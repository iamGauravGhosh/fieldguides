import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { resolve, join, dirname } from 'node:path'
import { createRequire } from 'node:module'
import { spawnSync } from 'node:child_process'
import { createMarkdownRenderer } from 'vitepress'
import { filterEntries } from '../docs/.vitepress/theme/reference.mjs'
const require = createRequire(import.meta.url)
const { parse, compileScript, compileTemplate } = require('vue/compiler-sfc')
const root = resolve('docs')
const catalog = JSON.parse(await readFile(join(root, '.vitepress/catalog.json'), 'utf8'))
const navigation = JSON.parse(await readFile(join(root, '.vitepress/navigation.json'), 'utf8'))
const standardModules = ['Prelude','Control.Monad','Data.Array','Data.Bits','Data.Char','Data.Complex','Data.Int','Data.Ix','Data.List','Data.Maybe','Data.Ratio','Data.Word','Foreign','Foreign.C','Foreign.C.Error','Foreign.C.String','Foreign.C.Types','Foreign.ForeignPtr','Foreign.Marshal','Foreign.Marshal.Alloc','Foreign.Marshal.Array','Foreign.Marshal.Error','Foreign.Marshal.Utils','Foreign.Ptr','Foreign.StablePtr','Foreign.Storable','Numeric','System.Environment','System.Exit','System.IO','System.IO.Error']
assert.deepEqual(catalog.modules.filter(m => m.scope === 'Haskell 2010').map(m => m.name).sort(), standardModules.sort())
assert.equal(new Set(catalog.symbols.map(s => `${s.module}/${s.name}`)).size, catalog.symbols.length)
assert.equal(filterEntries(catalog.symbols, '  READMAYBE  ', 'Text.Read')[0].name, 'readMaybe')
assert.ok(filterEntries(catalog.symbols, '>>=').some(s => s.name === '>>='))
assert.ok(filterEntries(catalog.symbols, "foldl'").some(s => s.name === "foldl'"))
assert.equal(filterEntries(catalog.symbols, 'no-such-fieldguide-symbol').length, 0)
assert.equal(filterEntries(catalog.symbols, 'readMaybe', '', 'Haskell 2010').length, 0)
assert.ok(filterEntries(catalog.symbols, 'map', 'Data.List').every(s => s.module === 'Data.List'))
assert.equal(filterEntries(catalog.modules, '', '', 'Haskell 2010').length, 31)
const pages = new Map()
async function walk(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public') continue
    const file = join(folder, entry.name)
    if (entry.isDirectory()) await walk(file)
    else if (file.endsWith('.md')) pages.set(file, await readFile(file, 'utf8'))
  }
}
await walk(root)
const md = await createMarkdownRenderer(root)
const anchors = new Map()
for (const [file, source] of pages) {
  assert.ok(!/is being written|is a scaffold|documentation still needs/i.test(source), `Starter content: ${file}`)
  const html = md.render(source.replace(/^---\n[\s\S]*?\n---\n/, ''))
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])
  assert.equal(new Set(ids).size, ids.length, `Duplicate anchors: ${file}`)
  anchors.set(file, new Set(ids))
  const compiled = compileTemplate({ source: html, filename: file, id: file })
  assert.deepEqual(compiled.errors, [], `Invalid Markdown/Vue: ${file}`)
}
function checkLink(url) {
  const [path, hash] = url.split('#')
  const file = join(root, path.replace(/^\//, '') + (path.endsWith('/') ? 'index.md' : '.md'))
  assert.ok(pages.has(file), `Missing navigation/catalog page ${url}`)
  if (hash) assert.ok(anchors.get(file).has(hash), `Missing catalog anchor ${url}`)
}
for (const item of [...catalog.modules, ...catalog.symbols]) checkLink(item.url)
for (const items of Object.values(navigation)) for (const item of items) checkLink(item.link)
const manifest = JSON.parse(await readFile('examples/manifest.json', 'utf8'))
for (const item of manifest) {
  const doc = pages.get(join(root, item.page))
  const blocks = [...doc.matchAll(/```haskell \[([^\]]+)\]\n([\s\S]*?)```/g)]
  const source = blocks.find(m => m[1] === item.fence)?.[2]
  assert.equal(await readFile(item.file, 'utf8'), source, `Example drift: ${item.file}`)
}
const cabal = pages.get(join(root, 'ghc/cabal.md')).match(/```text \[hello-guide.cabal\]\n([\s\S]*?)```/)[1]
assert.equal(await readFile('examples/hello-guide/hello-guide.cabal', 'utf8'), cabal)
for (const name of ['Home.vue', 'Explorer.vue', 'Sidebar.vue', 'SidebarSection.vue']) {
  const filename = join(root, '.vitepress/theme/components', name)
  const { descriptor, errors } = parse(await readFile(filename, 'utf8'), { filename })
  assert.deepEqual(errors, [])
  const script = compileScript(descriptor, { id: name })
  const result = compileTemplate({ source: descriptor.template.content, filename, id: name, compilerOptions: { bindingMetadata: script.bindings } })
  assert.deepEqual(result.errors, [], `Invalid component: ${name}`)
}
await import('./check-theme.mjs')
console.log(`${pages.size} pages: Markdown/Vue, catalog targets, navigation, standard module coverage, filters, and packaged examples verified.`)
const result = spawnSync(process.execPath, ['scripts/check-examples.mjs'], { stdio: 'inherit', env: process.env })
if (result.status !== 0) process.exit(result.status || 1)
