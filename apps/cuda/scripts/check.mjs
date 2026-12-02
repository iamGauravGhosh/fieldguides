import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'
import { createMarkdownRenderer, resolveConfig } from 'vitepress'
import { filterEntries, launchModel } from '../docs/.vitepress/theme/reference.mjs'
import { samples, tokenize } from '../docs/.vitepress/theme/home-data.mjs'
const require = createRequire(import.meta.url)
const { parse, compileScript, compileTemplate, compileStyle } = require('vue/compiler-sfc')
const root = resolve('docs')
const pages = new Map()
async function walk(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public') continue
    const path = join(folder, entry.name)
    if (entry.isDirectory()) await walk(path)
    else if (path.endsWith('.md')) pages.set(path, await readFile(path, 'utf8'))
  }
}
await walk(root)
const md = await createMarkdownRenderer(root)
const anchors = new Map()
for (const [file, source] of pages) {
  assert.doesNotMatch(source, /is being written|is a scaffold|documentation still needs/i, file)
  const html = md.render(source.replace(/^---\n[\s\S]*?\n---\n/, ''))
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])
  assert.equal(new Set(ids).size, ids.length, `Duplicate anchors: ${file}`)
  anchors.set(file, new Set(ids))
  assert.deepEqual(compileTemplate({ source: html, filename: file, id: file }).errors, [], `Invalid Markdown/Vue: ${file}`)
}
function checkLink(url) {
  const [path, anchor] = url.split('#')
  const file = join(root, path.slice(1) + (path.endsWith('/') ? 'index.md' : '.md'))
  assert.ok(pages.has(file), `Missing route ${url}`)
  if (anchor) assert.ok(anchors.get(file).has(anchor), `Missing anchor ${url}`)
}
const catalog = JSON.parse(await readFile(`${root}/.vitepress/catalog.json`, 'utf8'))
assert.equal(new Set(catalog.map(x => x.name)).size, catalog.length, 'Duplicate API names')
for (const entry of catalog) {
  checkLink(entry.url)
  assert.ok(entry.summary && entry.group)
  const page = join(root, entry.url.split('#')[0].slice(1) + '.md')
  assert.ok(pages.get(page).includes('`' + entry.name + '`'), `Indexed API not explained: ${entry.name}`)
}
// Check the important teaching areas independently of navigation generation.
for (const section of ['learn', 'language', 'runtime', 'library', 'nvcc', 'recipes']) checkLink(`/${section}/`)
for (const name of ['cudaMalloc', 'cudaMemcpyAsync', 'cudaStreamWaitEvent', '__syncthreads', '__shfl_down_sync', 'thrust::reduce', 'cub::DeviceReduce::Sum', 'cuda::std::array', 'cublasSaxpy', 'cufftExecC2C', 'curandGenerateUniform']) assert.ok(catalog.some(x => x.name === name), `Missing core entry ${name}`)
assert.equal(filterEntries(catalog, '  CUDAMALLOC  ', 'Runtime')[0].name, 'cudaMalloc')
assert.equal(filterEntries(catalog, 'copy bytes').some(x => x.name === 'cudaMemcpyAsync'), true)
assert.equal(filterEntries(catalog, 'cudaMalloc', 'CCCL').length, 0)
assert.equal(filterEntries(catalog, 'no-such-api').length, 0)
assert.equal(launchModel(19, 8).guarded, 5)
assert.equal(launchModel(32, 32).guarded, 0)
assert.equal(launchModel(33, 32).blocks, 2)
assert.equal(launchModel('', 0).elements, 1)
assert.equal(launchModel(1e9, 1e9).preview.length, 64)
const config = await resolveConfig('docs')
async function checkItems(items) { for (const item of items) { if (item.link) checkLink(item.link); if (item.items) await checkItems(item.items) } }
await checkItems(config.site.themeConfig.nav)
await checkItems(config.site.themeConfig.sidebar)
assert.ok(Array.isArray(config.site.themeConfig.sidebar), 'Keep one stable sidebar across docs routes')
assert.equal(config.site.themeConfig.search.provider, 'local')
const manifest = JSON.parse(await readFile('examples/manifest.json', 'utf8'))
for (const item of manifest) {
  const code = await readFile(join('examples', item.file), 'utf8')
  assert.ok(pages.get(join(root, item.page + '.md')).includes('```cpp [' + item.file + ']\n' + code + '```'), `Example drift: ${item.file}`)
  assert.equal(await readFile(join(root, 'public/examples', item.file), 'utf8'), code)
  assert.ok(pages.get(join(root, item.page + '.md')).includes('```text\n' + item.expected + '```'), `Expected output drift: ${item.file}`)
}
const helper = await readFile('examples/check.cuh', 'utf8')
assert.ok(pages.get(join(root, 'learn/errors.md')).includes(helper))
assert.equal(await readFile(join(root, 'public/examples/check.cuh'), 'utf8'), helper)
assert.equal(await readFile('examples/separate/check.cuh', 'utf8'), helper)
for (const [, name, code] of pages.get(join(root, 'nvcc/separate-compilation.md')).matchAll(/```cpp \[([^\]]+)\]\n([\s\S]*?)```/g)) assert.equal(await readFile(join('examples/separate', name), 'utf8'), code)
for (const sample of samples) {
  assert.equal(tokenize(sample.code).map(token => token.text).join(''), sample.code, 'Highlighting must preserve source')
  checkLink(sample.link)
  const code = await readFile(join('examples', sample.file), 'utf8')
  for (const line of sample.code.split('\n')) assert.ok(code.replace(/\s+/g, '').includes(line.replace(/\s+/g, '')), `Homepage sample drift: ${sample.file}`)
  assert.equal(manifest.find(x => x.file === sample.file).expected.trim(), sample.output)
}
for (const name of ['Home', 'Explorer', 'LaunchLab', 'Download']) {
  const filename = join(root, '.vitepress/theme/components', name + '.vue')
  const { descriptor, errors } = parse(await readFile(filename, 'utf8'), { filename })
  assert.deepEqual(errors, [])
  const script = compileScript(descriptor, { id: name })
  assert.deepEqual(compileTemplate({ source: descriptor.template.content, filename, id: name, compilerOptions: { bindingMetadata: script.bindings } }).errors, [], name)
}
assert.deepEqual(compileStyle({ source: await readFile(join(root, '.vitepress/theme/cuda.css'), 'utf8'), filename: 'cuda.css', id: 'cuda' }).errors, [])
for (const source of pages.values()) for (const match of source.matchAll(/<CudaDownload file="([^"]+)"/g)) await readFile(join(root, 'public/examples', match[1]))
await import('./check-theme.mjs')
console.log(`${pages.size} pages, ${catalog.length} catalog entries, all routes/anchors, Markdown/Vue/CSS, ${manifest.length + 1} example programs and downloads validated.`)
