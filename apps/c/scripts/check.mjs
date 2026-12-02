import { readFile, readdir, mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { resolve, dirname, join, basename } from 'node:path'
import { tmpdir } from 'node:os'
import { openSync, closeSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { createMarkdownRenderer } from 'vitepress'
import assert from 'node:assert/strict'
import { filterReference } from '../docs/.vitepress/theme/reference.mjs'
import { examples as homepageExamples } from '../docs/.vitepress/theme/home-data.mjs'

const require = createRequire(import.meta.url)
const { parse, compileScript, compileTemplate } = require('vue/compiler-sfc')
const root = resolve('docs')
const catalog = JSON.parse(await readFile(join(root, '.vitepress/catalog.json'), 'utf8'))
const languageCatalog = JSON.parse(await readFile(join(root, '.vitepress/language-catalog.json'), 'utf8'))
const errors = []
// Protect the user's C99 default and verify real catalog searches across versions.
try {
  assert.equal(filterReference(catalog.headers, '', 'All topics', 'C99').length, 24)
  assert.equal(filterReference(catalog.headers, '', 'All topics', 'All versions').length, 31)
  assert.ok(!filterReference(catalog.symbols, 'snprintf', 'All topics', 'C90').some(s => s.name === 'snprintf'))
  assert.ok(filterReference(catalog.symbols, 'snprintf', 'All topics', 'C99').some(s => s.name === 'snprintf'))
  assert.equal(filterReference(catalog.symbols, 'atomic_load', 'All topics', 'C99').length, 0)
  assert.ok(filterReference(catalog.symbols, 'atomic_load', 'Concurrency', 'C11').length > 0)
  assert.equal(filterReference(catalog.headers, 'not-a-real-symbol', 'All topics', 'All versions').length, 0)
  assert.equal(filterReference(catalog.headers, '  STDIO  ', 'Input & output', 'C99')[0]?.name, 'stdio')
} catch (error) { errors.push(`Reference filter: ${error.message}`) }
// Independent keyword/directive inventories prevent a single passing count from
// hiding a missing entry or an accidental substitution with a later spelling.
try {
  const c99Keywords = 'auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while _Bool _Complex _Imaginary'.split(' ')
  const keywords = languageCatalog.entries.filter(item => item.kind === 'Keyword' && ['C90', 'C95', 'C99'].includes(item.since))
  assert.deepEqual(keywords.map(item => item.name).sort(), c99Keywords.sort())
  const directives = ['#include', '#define', '#undef', '#if', '#ifdef', '#ifndef', '#elif', '#else', '#endif', '#line', '#error', '#pragma', '# (null directive)']
  assert.deepEqual(languageCatalog.entries.filter(item => item.kind === 'Directive').map(item => item.name).sort(), directives.sort())
  assert.equal(new Set(languageCatalog.entries.map(item => `${item.kind}/${item.name}`)).size, languageCatalog.entries.length)
  for (const name of ['typedef', 'static', 'extern', 'const', 'sizeof', '_Pragma']) {
    assert.ok(filterReference(languageCatalog.entries, name, 'All topics', 'C99').some(item => item.name === name), `Missing searchable language entry ${name}`)
  }
  assert.equal(filterReference(languageCatalog.entries, '_Generic', 'All topics', 'C99').length, 0)
  assert.ok(filterReference(languageCatalog.entries, '_Generic', 'All topics', 'C11').some(item => item.name === '_Generic'))
} catch (error) { errors.push(`Language coverage: ${error.message}`) }
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const paths = []
  for (const entry of entries) {
    if (['cache', 'dist', 'node_modules'].includes(entry.name)) continue
    const path = join(dir, entry.name)
    if (entry.isDirectory()) paths.push(...await walk(path))
    else paths.push(path)
  }
  return paths
}
const files = await walk(root)
const pages = new Map(await Promise.all(files.filter(f => f.endsWith('.md')).map(async file => [file, await readFile(file, 'utf8')])))
// Keep the packaged multi-file project identical to the code learners copy.
try {
  const lesson = pages.get(join(root, 'learn/multiple-files.md'))
  const snippets = new Map([...lesson.matchAll(/```c\s*\[([^\]]+)\][^\n]*\n([\s\S]*?)```/g)].map(match => [match[1], match[2]]))
  for (const [name, path] of [['temperature.h', 'include/temperature.h'], ['temperature.c', 'src/temperature.c'], ['main.c', 'src/main.c']]) {
    assert.equal(await readFile(resolve('examples/temperature', path), 'utf8'), snippets.get(name), `Packaged ${path} differs from lesson`)
  }
  const makeGuide = pages.get(join(root, 'gcc/makefiles.md'))
  const makefile = makeGuide.match(/```makefile \[Makefile\]\n([\s\S]*?)```/)?.[1]
  assert.ok(makefile, 'Missing documented Makefile')
  assert.equal(await readFile(resolve('examples/temperature/Makefile'), 'utf8'), makefile)
  assert.equal(await readFile(resolve('examples/temperature/expected-output.txt'), 'utf8'), lesson.match(/```text\n([\s\S]*?)```/)?.[1])
} catch (error) { errors.push(`Multi-file project: ${error.message}`) }
const md = await createMarkdownRenderer(root)
const pageAnchors = new Map()
for (const [file, source] of pages) {
  try {
    const html = md.render(source.replace(/^---\n[\s\S]*?\n---\n/, ''))
    const anchors = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])
    if (new Set(anchors).size !== anchors.length) errors.push(`${file}: duplicate heading ids`)
    pageAnchors.set(file, new Set(anchors))
    const compiled = compileTemplate({ source: html, filename: file, id: file })
    for (const error of compiled.errors) errors.push(`${file}: ${String(error)}`)
  } catch (error) { errors.push(`${file}: ${error.message}`) }
}

function checkLink(file, raw) {
  if (/^(https?:|mailto:|data:)/.test(raw)) return
  const [path, anchor] = raw.split('#')
  let target = path ? (path.startsWith('/') ? join(root, path) : resolve(dirname(file), path)) : file
  if (path.endsWith('/')) target = join(target, 'index')
  if (!target.endsWith('.md')) target += '.md'
  if (!pages.has(target)) errors.push(`${file}: broken link ${raw}`)
  else if (anchor && !pageAnchors.get(target)?.has(anchor)) errors.push(`${file}: missing anchor ${raw}`)
}
for (const [file, source] of pages) {
  const prose = source.replace(/```[\s\S]*?```/g, '')
  for (const match of prose.matchAll(/\]\(([^\s)]+)\)/g)) checkLink(file, match[1])
}
if (catalog.headers.length !== 31) errors.push('Expected 31 C17/C23 standard headers')
const keys = new Set()
for (const item of [...catalog.headers, ...catalog.symbols, ...languageCatalog.entries]) {
  checkLink(join(root, 'index.md'), item.url)
  if (item.header) {
    const key = `${item.header}/${item.name}`
    if (keys.has(key)) errors.push(`Duplicate catalog entry ${key}`)
    keys.add(key)
  }
}
for (const file of files.filter(f => f.endsWith('.vue'))) {
  const source = await readFile(file, 'utf8')
  const result = parse(source, { filename: file })
  for (const error of result.errors) errors.push(`${file}: ${String(error)}`)
  try {
    const script = compileScript(result.descriptor, { id: file })
    const template = compileTemplate({ source: result.descriptor.template.content, filename: file, id: file, compilerOptions: { bindingMetadata: script.bindings } })
    for (const error of template.errors) errors.push(`${file}: ${String(error)}`)
  } catch (error) { errors.push(`${file}: ${error.message}`) }
}

// Syntax checks only: never emit an object file or executable during local validation.
const scratch = await mkdtemp(join(tmpdir(), 'c-fieldguide-'))
let examples = 0
let headerProbes = 0
let pageNumber = 0
async function checkSource(file, name, path, standard = 'c99') {
  const flags = [`-std=${standard}`, '-Wall', '-Wextra', '-Werror', '-fsyntax-only']
  if (!standard.startsWith('gnu')) flags.push('-Wpedantic')
  // File descriptors also work where the sandbox disallows socket-backed pipes.
  const log = join(scratch, 'diagnostic.txt')
  const fd = openSync(log, 'w')
  const result = spawnSync(process.env.CC || 'gcc', [...flags, path], { stdio: ['ignore', fd, fd] })
  closeSync(fd)
  if (result.error) errors.push(`GCC unavailable: ${result.error.message}`)
  else if (result.status !== 0) errors.push(`${file} (${name}):\n${await readFile(log, 'utf8')}`)
}
try {
  for (const [file, source] of pages) {
    const pageScratch = join(scratch, String(pageNumber++))
    await mkdir(pageScratch)
    const headers = new Set()
    for (const match of source.matchAll(/```c\s*\[([^\]]+\.h)\][^\n]*\n([\s\S]*?)```/g)) {
      const [, name, code] = match
      if (basename(name) !== name || headers.has(name)) {
        errors.push(`${file}: invalid or duplicate example header ${name}`)
        continue
      }
      headers.add(name)
      await writeFile(join(pageScratch, name), code)
    }
    for (const name of headers) {
      const probe = join(pageScratch, `header-probe-${headerProbes++}.c`)
      await writeFile(probe, `#include "${name}"\n#include "${name}"\n`)
      await checkSource(file, `${name} standalone/repeated include`, probe)
    }
    for (const match of source.matchAll(/```c\s*\[([^\]]+\.c)\][^\n]*\n([\s\S]*?)```/g)) {
      const [, name, code] = match
      if (basename(name) !== name) { errors.push(`${file}: invalid example source name ${name}`); continue }
      const standard = code.match(/\/\* std: (\w+) \*\//)?.[1] || 'c99'
      const path = join(pageScratch, `${examples++}-${name}`)
      await writeFile(path, code)
      await checkSource(file, name, path, standard)
    }
  }
  for (const example of homepageExamples) {
    const path = join(scratch, `homepage-${example.file}`)
    await writeFile(path, example.code)
    await checkSource('Homepage concept illustration', example.file, path)
    examples++
  }
} finally {
  await rm(scratch, { recursive: true, force: true })
}
if (errors.length) {
  console.error(errors.join('\n\n'))
  console.error(`\n${errors.length} validation failures`)
  process.exitCode = 1
} else {
  console.log(`Validated ${pages.size} pages, ${catalog.headers.length} library headers, ${catalog.symbols.length} library symbols, ${languageCatalog.entries.length} language entries (all 37 C99 keywords and directive families), Vue templates, local links/anchors, ${examples} C sources, ${headerProbes} standalone/repeated-header probes, and packaged project parity (GCC syntax only).`)
}
