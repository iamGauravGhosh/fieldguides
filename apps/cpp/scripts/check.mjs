import assert from 'node:assert/strict'
import { readFile, readdir, mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { join, resolve, basename } from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { createMarkdownRenderer } from 'vitepress'
import { checkSite } from '../../../tooling/vitepress/check-site.mjs'
import { editions, filterReference } from '../docs/.vitepress/theme/reference.mjs'
import { examples as homeExamples, tokenize } from '../docs/.vitepress/theme/home-data.mjs'

const run = process.argv.includes('--run')
if (run && !process.env.CI) throw new Error('Compiled example execution is CI-only. Use pnpm check locally.')
const root = resolve('docs'), compiler = process.env.CXX || 'g++'
const require = createRequire(import.meta.url)
const { parse, compileScript, compileTemplate } = require('vue/compiler-sfc')
const catalog = JSON.parse(await readFile(join(root, '.vitepress/catalog.json'), 'utf8'))
const language = JSON.parse(await readFile(join(root, '.vitepress/language-catalog.json'), 'utf8'))
const navigation = JSON.parse(await readFile(join(root, '.vitepress/navigation.json'), 'utf8'))
const errors = [], skipped = []
let checked = 0, executed = 0, probes = 0
const result = await checkSite(root)
const markdown = await createMarkdownRenderer(root)

async function walk(dir) {
  const paths = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (['node_modules', 'dist', 'cache', 'public'].includes(entry.name)) continue
    const path = join(dir, entry.name)
    if (entry.isDirectory()) paths.push(...await walk(path))
    else paths.push(path)
  }
  return paths
}
const files = await walk(root)
const pages = new Map(await Promise.all(files.filter(file => file.endsWith('.md')).map(async file => [file, await readFile(file, 'utf8')])))
const anchors = new Map()
for (const [file, source] of pages) {
  const html = markdown.render(source.replace(/^---\n[\s\S]*?\n---\n/, ''))
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
  if (new Set(ids).size !== ids.length) errors.push(`${file}: duplicate heading id`)
  anchors.set(file, new Set(ids))
  const compiled = compileTemplate({ source: html, filename: file, id: file })
  for (const error of compiled.errors) errors.push(`${file}: ${String(error)}`)
}
function checkLink(url) {
  const [path, anchor] = url.split('#')
  const file = join(root, `${path.replace(/^\//, '').replace(/\/$/, '/index')}.md`)
  assert.ok(pages.has(file), `Missing catalog/navigation target ${url}`)
  if (anchor) assert.ok(anchors.get(file).has(anchor), `Missing catalog anchor ${url}`)
}
// Inventory is frozen independently of the catalog so one accidentally missing header cannot pass.
const nativeHeaders = `algorithm any array atomic barrier bit bitset charconv chrono codecvt compare complex concepts condition_variable coroutine deque exception execution expected filesystem flat_map flat_set format forward_list fstream functional future generator initializer_list iomanip ios iosfwd iostream istream iterator latch limits list locale map mdspan memory memory_resource mutex new numbers numeric optional ostream print queue random ranges ratio regex scoped_allocator semaphore set shared_mutex source_location span spanstream sstream stack stacktrace stdexcept stdfloat stop_token streambuf string string_view strstream syncstream system_error thread tuple type_traits typeindex typeinfo unordered_map unordered_set utility valarray variant vector version`.split(' ')
const cHeaders = `cassert cctype cerrno cfenv cfloat cinttypes climits clocale cmath csetjmp csignal cstdarg cstddef cstdint cstdio cstdlib cstring ctime cuchar cwchar cwctype`.split(' ')
assert.deepEqual(catalog.headers.map(item => item.name).sort(), [...nativeHeaders, ...cHeaders].sort())
const keywords = `alignas alignof and and_eq asm auto bitand bitor bool break case catch char char8_t char16_t char32_t class compl concept const consteval constexpr constinit const_cast continue co_await co_return co_yield decltype default delete do double dynamic_cast else enum explicit export extern false float for friend goto if inline int long mutable namespace new noexcept not not_eq nullptr operator or or_eq private protected public register reinterpret_cast requires return short signed sizeof static static_assert static_cast struct switch template this thread_local throw true try typedef typeid typename union unsigned using virtual void volatile wchar_t while xor xor_eq`.split(' ')
for (const keyword of keywords) assert.ok(language.some(item => item.name === keyword), `Missing keyword ${keyword}`)
for (const items of [catalog.headers, catalog.symbols, language]) {
  const seen = new Set()
  for (const item of items) {
    const key = `${item.header || ''}/${item.name}`
    assert.ok(!seen.has(key), `Duplicate index entry ${key}`)
    seen.add(key)
    assert.ok(editions.includes(item.since), `Invalid edition ${item.since}`)
    checkLink(item.url)
  }
}
for (const [section, items] of Object.entries(navigation)) for (const [slug] of items) checkLink(`/${section}/${slug}`)
for (const url of ['/gcc/standards', '/gcc/tooling', '/gcc/makefiles', '/gcc/extensions', '/recipes/parse-number', '/recipes/word-count', '/recipes/sort-records', '/recipes/read-file', '/recipes/work-queue', '/about']) checkLink(url)
assert.equal(filterReference(catalog.headers, '  VECTOR  ')[0]?.name, 'vector')
assert.equal(filterReference(catalog.headers, 'expected', 'All topics', 'C++20').length, 0)
assert.equal(filterReference(catalog.headers, 'expected', 'All topics', 'C++23')[0]?.name, 'expected')
assert.equal(filterReference(catalog.headers, 'vector', 'Text').length, 0)
assert.equal(filterReference(catalog.symbols, 'parse whitespace').some(item => item.name === 'std::from_chars'), true)
assert.equal(filterReference(catalog.headers, 'not-a-real-header').length, 0)
assert.equal(filterReference(language, 'co_yield', 'All topics', 'C++17').length, 0)
assert.equal(filterReference(language, 'co_yield', 'All topics', 'C++20')[0]?.name, 'co_yield')

for (const file of files.filter(file => file.endsWith('.vue'))) {
  const { descriptor, errors: parseErrors } = parse(await readFile(file, 'utf8'), { filename: file })
  errors.push(...parseErrors.map(error => `${file}: ${String(error)}`))
  try {
    const script = compileScript(descriptor, { id: file })
    const template = compileTemplate({ source: descriptor.template.content, filename: file, id: file, compilerOptions: { bindingMetadata: script.bindings } })
    errors.push(...template.errors.map(error => `${file}: ${String(error)}`))
  } catch (error) { errors.push(`${file}: ${error.message}`) }
}
const scratch = await mkdtemp(join(tmpdir(), 'cpp-fieldguide-'))
function command(args, options = {}) {
  const result = spawnSync(compiler, args, { encoding: 'utf8', timeout: 30000, maxBuffer: 4 * 1024 * 1024, ...options })
  if (result.error) throw result.error
  return result
}
const macros = new Map()
for (const standard of ['c++20', 'c++23']) {
  const result = command([`-std=${standard}`, '-dM', '-E', '-x', 'c++', '-include', 'version', '-'], { input: '' })
  assert.equal(result.status, 0, result.stderr)
  macros.set(standard, new Map([...result.stdout.matchAll(/^#define (\w+) (\d+)L?$/gm)].map(match => [match[1], Number(match[2])])))
}
async function checkSource(file, name, code, folder) {
  const standard = code.match(/^\/\/ std: (c\+\+\d+)$/m)?.[1] || 'c++20'
  assert.ok(macros.has(standard), `${file}: unsupported example standard ${standard}`)
  const requirement = code.match(/^\/\/ requires: (\w+) >= (\d+)L?$/m)
  if (code.includes('// requires:') && !requirement) throw new Error(`${file}: malformed feature requirement`)
  if (requirement && (macros.get(standard).get(requirement[1]) || 0) < Number(requirement[2])) {
    skipped.push(`${file} [${name}]: needs ${requirement[1]} >= ${requirement[2]}`)
    return null
  }
  const source = join(folder, name)
  await writeFile(source, code)
  const flags = [`-std=${standard}`, '-Wall', '-Wextra', '-Wpedantic', '-Werror', '-pthread']
  const result = command([...flags, '-fsyntax-only', '-I', folder, source])
  if (result.status !== 0) errors.push(`${file} [${name}]:\n${result.stderr}`)
  checked++
  return result.status === 0 ? { source, flags } : null
}
try {
  let pageNumber = 0
  for (const [file, source] of pages) {
    const folder = join(scratch, String(pageNumber++))
    await mkdir(folder)
    const blocks = [...source.matchAll(/```cpp\s+\[([^\]]+)\]\n([\s\S]*?)```/g)]
    const names = new Set()
    for (const [, name, code] of blocks) {
      assert.equal(basename(name), name, `Unsafe example path ${name}`)
      assert.ok(!names.has(name), `${file}: duplicate example filename ${name}`)
      names.add(name)
      if (name.endsWith('.hpp')) {
        await writeFile(join(folder, name), code)
        const result = command(['-std=c++20', '-Wall', '-Wextra', '-Wpedantic', '-Werror', '-fsyntax-only', '-x', 'c++', '-I', folder, '-'], { input: `#include "${name}"\n#include "${name}"\n` })
        if (result.status !== 0) errors.push(`${file} header ${name}: ${result.stderr}`)
        probes++
      }
    }
    const valid = []
    for (const block of blocks) {
      const [, name, code] = block
      if (!name.endsWith('.cpp')) continue
      const checked = await checkSource(file, name, code, folder)
      if (checked) valid.push({ ...checked, name, code, block })
    }
    if (run) for (const item of valid) {
      if (!/\bint main\s*\(/.test(item.code) || item.code.includes('// run: manual')) continue
      const executable = join(folder, `${item.name}.out`)
      const companions = valid.filter(other => !/\bint main\s*\(/.test(other.code)).map(other => other.source)
      const link = command([...item.flags, item.source, ...companions, '-lstdc++exp', '-ltbb', '-o', executable])
      if (link.status !== 0) { errors.push(`${file} [${item.name}] link: ${link.stderr}`); continue }
      // File examples operate only inside their per-page temporary directory.
      await writeFile(join(folder, 'fieldguide-example.txt'), 'A line of text\n')
      const execution = spawnSync(executable, [], { cwd: folder, encoding: 'utf8', input: 'Ada Lovelace\n', timeout: 10000 })
      if (execution.error || execution.status !== 0) errors.push(`${file} [${item.name}] run: ${execution.error?.message || execution.stderr || execution.status}`)
      const after = source.slice(item.block.index + item.block[0].length)
      const expected = after.match(/^\s*Expected output:\s*```text\n([\s\S]*?)```/)?.[1]
      if (expected !== undefined && execution.stdout !== expected) errors.push(`${file} [${item.name}] output: expected ${JSON.stringify(expected)}, got ${JSON.stringify(execution.stdout)}`)
      executed++
    }
  }
  // Every interactive homepage example stays identical to a checked guide.
  for (const example of homeExamples) {
    const source = pages.get(join(root, example.source))
    const block = [...source.matchAll(/```cpp \[([^\]]+)\]\n([\s\S]*?)```/g)].find(match => match[1] === example.file)
    assert.equal(example.code.trim(), block?.[2].trim(), `Homepage ${example.file} differs from its guide`)
    assert.equal(tokenize(example.code).map(token => token.text).join(''), example.code, 'Highlighting must preserve source')
    checkLink(example.link)
  }
  const lesson = pages.get(join(root, 'learn/multiple-files.md'))
  for (const [name, code] of [...lesson.matchAll(/```cpp \[([^\]]+)\]\n([\s\S]*?)```/g)].map(match => [match[1], match[2]])) {
    const path = name.endsWith('.hpp') ? `include/${name}` : `src/${name}`
    assert.equal(await readFile(resolve('examples/stats', path), 'utf8'), code, `Packaged ${path} differs from the lesson`)
  }
  const makefile = pages.get(join(root, 'gcc/makefiles.md')).match(/```makefile \[Makefile\]\n([\s\S]*?)```/)?.[1]
  assert.equal(await readFile(resolve('examples/stats/Makefile'), 'utf8'), makefile)
  assert.equal(await readFile(resolve('examples/stats/expected-output.txt'), 'utf8'), lesson.match(/```text\n(Total: [\s\S]*?)```/)?.[1])
} finally { await rm(scratch, { recursive: true, force: true }) }
if (skipped.length) console.log(`Unavailable features (${skipped.length} examples explicitly skipped):\n${skipped.join('\n')}`)
if (errors.length) { console.error(errors.join('\n\n')); process.exitCode = 1 }
else console.log(`Validated ${result.pages} pages, ${result.links} local links, ${catalog.headers.length} headers, ${catalog.symbols.length} API entries, all ${keywords.length} C++23 keywords, Vue templates, ${checked} C++ sources, ${probes} repeated-header probes, filters, and packaged-project parity (${run ? `${executed} executed` : 'g++ syntax only'}).`)
