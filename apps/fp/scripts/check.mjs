import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { createRequire } from 'node:module'
import { spawnSync } from 'node:child_process'
import * as Vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMarkdownRenderer, resolveConfig } from 'vitepress'
import * as pipeline from '../docs/.vitepress/theme/pipeline.mjs'

const require = createRequire(import.meta.url)
const { parse, compileScript, compileStyle, compileTemplate } = require('vue/compiler-sfc')
const root = resolve('docs'), theme = join(root, '.vitepress/theme')
const catalog = JSON.parse(await readFile(join(theme, 'examples.json'), 'utf8'))
const md = await createMarkdownRenderer(root)
const pages = new Map()
async function walk(folder) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public') continue
    const filename = join(folder, entry.name)
    if (entry.isDirectory()) await walk(filename)
    else if (entry.name.endsWith('.md')) {
      const source = await readFile(filename, 'utf8')
      assert.doesNotMatch(source, /is being written|is a scaffold|documentation still needs/)
      const html = md.render(source.replace(/^---\n[\s\S]*?\n---\n/, ''))
      assert.deepEqual(compileTemplate({ source: html, filename, id: filename }).errors, [], filename)
      pages.set(filename, source)
    }
  }
}
await walk(root)
const config = await resolveConfig('docs')
async function checkLink(link) {
  if (!link.startsWith('/')) return
  const [path, hash] = link.split('#')
  const filename = join(root, path.slice(1) + (path.endsWith('/') ? 'index.md' : '.md'))
  assert.ok(pages.has(filename), `Missing page ${link}`)
  if (hash) assert.ok(md.render(pages.get(filename)).includes(`id="${hash}"`), link)
}
async function checkNav(items) {
  for (const item of items) {
    if (item.link) await checkLink(item.link)
    if (item.items) await checkNav(item.items)
  }
}
await checkNav(config.site.themeConfig.nav)
await checkNav(config.site.themeConfig.sidebar)
assert.equal(config.site.themeConfig.search.provider, 'local')
assert.deepEqual(catalog.languages.map(item => item.id), ['c', 'cpp', 'haskell', 'python', 'typescript'])
const conceptPages = { pipeline: 'collections', composition: 'composition', updates: 'immutability', errors: 'errors', recursion: 'recursion' }
assert.equal(catalog.examples.length, 5)
for (const example of catalog.examples) {
  assert.deepEqual(Object.keys(example.sources), catalog.languages.map(item => item.id))
  const source = pages.get(join(root, `concepts/${conceptPages[example.id]}.md`))
  for (const language of catalog.languages) {
    assert.ok(example.notes[language.id], `Missing language note: ${example.id}/${language.id}`)
    assert.ok(source.includes('```' + language.fence + ' [' + language.name + ']\n' + example.sources[language.id] + '```'), `Example drift: ${example.id}/${language.id}`)
  }
  assert.ok(source.includes('```text\n' + example.output + '\n```'))
}
assert.deepEqual(pipeline.parseInput(' -2, +4, 0 '), { values: [-2, 4, 0], error: '' })
assert.deepEqual(pipeline.parseInput('  ').values, [])
for (const text of ['1,,2', '1,', '1.2', '1e2', 'Infinity', '101', '-101', '0x10', Array(25).fill('1').join(',')]) assert.ok(pipeline.parseInput(text).error, `Accepted invalid input ${text}`)
const values = [1, 2, 3, 4, 5, 6]
assert.deepEqual(pipeline.tracePipeline(values), { input: values, selected: [2, 4, 6], mapped: [4, 16, 36], total: 56 })
assert.equal(pipeline.tracePipeline(values, false, true).total, 91)
assert.equal(pipeline.tracePipeline(values, true, false).total, 12)
assert.equal(pipeline.tracePipeline(values, false, false).total, 21)
assert.equal(pipeline.tracePipeline([]).total, 0)
assert.equal(pipeline.tracePipeline([-2, -1, 0, 3]).total, 4)
assert.deepEqual(values, [1, 2, 3, 4, 5, 6])

const warnings = []
const imports = { vue: Vue, vitepress: { withBase: path => `/guide${path}` }, '../examples.json': catalog, '../pipeline.mjs': pipeline }
async function load(name) {
  const filename = join(theme, 'components', `${name}.vue`)
  const { descriptor, errors } = parse(await readFile(filename, 'utf8'), { filename })
  assert.deepEqual(errors, [])
  const compiled = compileScript(descriptor, { id: name, inlineTemplate: true })
  const code = compiled.content.replace(/^import\s+([\s\S]*?)\s+from\s+(['"])([^'"]+)\2[ \t]*;?[ \t]*(?:\n|$)/gm, (_, clause, quote, specifier) => {
    assert.ok(Object.hasOwn(imports, specifier), `Unhandled component import: ${specifier}`)
    return `const ${clause.trim().startsWith('{') ? clause.replace(/\bas\b/g, ':') : clause} = __imports[${JSON.stringify(specifier)}];\n`
  }).replace('export default', 'return')
  return new Function('__imports', code)(imports)
}
const Explorer = await load('ExampleExplorer'), Lab = await load('PipelineLab')
imports['./ExampleExplorer.vue'] = Explorer
const Home = await load('Home')
for (const [component, props] of [[Home, {}], [Explorer, {}], [Lab, {}], ...catalog.languages.map(language => [Explorer, { initialLanguage: language.id }])]) {
  const app = Vue.createSSRApp(component, props)
  app.config.warnHandler = warning => warnings.push(warning)
  const html = await renderToString(app)
  assert.doesNotMatch(html, /href="\/(?!guide)/, 'Links must respect the VitePress base path')
  for (const match of html.matchAll(/href="\/guide([^"]+)"/g)) await checkLink(match[1])
  assert.doesNotMatch(html, /undefined/)
  if (component === Lab) assert.match(html, />56</)
}
assert.deepEqual(compileStyle({ source: await readFile(join(theme, 'fp.css'), 'utf8'), filename: 'fp.css', id: 'fp' }).errors, [])

// Exercise actual Vue handlers and state, including invalid input and copy failure.
function node(type, text = '') { return Object.assign(new EventTarget(), { type, tagName: type.toUpperCase(), text, props: {}, children: [], parent: null, get options() { return this.children.filter(child => child.type === 'option') } }) }
const renderer = Vue.createRenderer({
  createElement: type => node(type), createText: text => node('#text', text), createComment: text => node('#comment', text),
  setText: (n, text) => { n.text = text }, setElementText: (n, text) => { n.text = text; n.children = [] },
  patchProp(n, key, old, value) { n.props[key] = value; if (key === 'value') n.value = value },
  parentNode: n => n.parent, nextSibling: n => n.parent?.children[n.parent.children.indexOf(n) + 1],
  insert(n, parent, anchor) { if (n.parent) n.parent.children.splice(n.parent.children.indexOf(n), 1); const i = anchor ? parent.children.indexOf(anchor) : -1; parent.children.splice(i < 0 ? parent.children.length : i, 0, n); n.parent = parent },
  remove(n) { if (n.parent) n.parent.children.splice(n.parent.children.indexOf(n), 1); n.parent = null },
  insertStaticContent(content, parent, anchor) { const n = node('#static', content); const i = anchor ? parent.children.indexOf(anchor) : -1; parent.children.splice(i < 0 ? parent.children.length : i, 0, n); n.parent = parent; return [n, n] }
})
const find = (n, test) => test(n) ? n : n.children.map(child => find(child, test)).find(Boolean)
const text = n => (n.text || '') + n.children.map(text).join('')
const button = (container, label) => find(container, n => n.type === 'button' && text(n) === label)
const saved = new Map(['document', 'navigator'].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]))
let clipboard = ''
try {
  Object.defineProperty(globalThis, 'document', { configurable: true, value: { activeElement: null } })
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { clipboard: { async writeText(value) { clipboard = value } } } })
  const container = node('root'), app = renderer.createApp(Explorer)
  app.config.warnHandler = warning => warnings.push(warning)
  app.mount(container)
  for (const language of catalog.languages) {
    button(container, language.name).props.onClick(); await Vue.nextTick()
    assert.match(text(container), new RegExp(language.file.replace('.', '\\.')))
    await button(container, 'Copy source').props.onClick(); await Vue.nextTick()
    assert.equal(clipboard, catalog.examples[0].sources[language.id])
    assert.match(text(container), /Source copied/)
  }
  const select = find(container, n => n.type === 'select')
  select.props['onUpdate:modelValue']('errors'); await Vue.nextTick()
  assert.match(text(container), /no result/)
  button(container, 'Haskell').props.onClick(); await Vue.nextTick()
  assert.match(text(find(container, n => n.props.class === 'fp-expected')), /5\.0\nno result/)
  button(container, 'TypeScript').props.onClick(); await Vue.nextTick()
  assert.equal(text(find(container, n => n.props.class === 'fp-expected')).includes('5.0'), false)
  assert.doesNotMatch(text(container), /Source copied/)
  globalThis.navigator.clipboard.writeText = async () => { throw new Error('Denied') }
  await button(container, 'Copy source').props.onClick(); await Vue.nextTick()
  assert.match(text(container), /Copy unavailable/)
  const search = find(container, n => n.type === 'input')
  search.props['onUpdate:modelValue']('NO-SUCH-CONCEPT'); await Vue.nextTick()
  assert.match(text(container), /No examples match/)
  button(container, 'Clear search').props.onClick(); await Vue.nextTick()
  assert.doesNotMatch(text(container), /No examples match/)
  search.props['onUpdate:modelValue']('ReCuR'); await Vue.nextTick()
  assert.match(text(container), /gcd/)
  app.unmount()
  const labContainer = node('root'), lab = renderer.createApp(Lab)
  lab.config.warnHandler = warning => warnings.push(warning)
  lab.mount(labContainer)
  const input = find(labContainer, n => n.type === 'input' && n.props.id === 'pipeline-input')
  const result = () => text(find(labContainer, n => n.type === 'strong'))
  assert.equal(result(), '56')
  input.props['onUpdate:modelValue']('1,,2'); await Vue.nextTick()
  assert.ok(find(labContainer, n => n.props.role === 'alert'))
  assert.equal(input.props['aria-invalid'], true)
  assert.ok(!find(labContainer, n => n.type === 'strong'))
  button(labContainer, 'Empty').props.onClick(); await Vue.nextTick()
  assert.equal(result(), '0')
  button(labContainer, 'With negatives').props.onClick(); await Vue.nextTick()
  assert.equal(result(), '4')
  button(labContainer, 'Default').props.onClick(); await Vue.nextTick()
  function all(n, test) { return [...(test(n) ? [n] : []), ...n.children.flatMap(child => all(child, test))] }
  const checkboxes = all(labContainer, n => n.type === 'input' && n.props.type === 'checkbox')
  checkboxes[0].props['onUpdate:modelValue'](false); await Vue.nextTick()
  assert.equal(result(), '91')
  checkboxes[1].props['onUpdate:modelValue'](false); await Vue.nextTick()
  assert.equal(result(), '21')
  lab.unmount()
} finally {
  for (const [key, descriptor] of saved) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor)
    else delete globalThis[key]
  }
}
assert.deepEqual(warnings, [])
console.log(`${pages.size} pages verified: Markdown/Vue, navigation, 25 consistent programs, SSR/base paths, example search/language/copy, pipeline toggles/presets/invalid input, and CSS.`)
const result = spawnSync(process.execPath, ['scripts/check-examples.mjs'], { stdio: 'inherit', env: process.env })
if (result.status !== 0) process.exit(result.status || 1)
