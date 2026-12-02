import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import * as Vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import * as reference from '../docs/.vitepress/theme/reference.mjs'
import * as homeData from '../docs/.vitepress/theme/home-data.mjs'
const require = createRequire(import.meta.url)
const { parse, compileScript } = require('vue/compiler-sfc')
const root = resolve('docs')
const catalog = JSON.parse(await readFile(`${root}/.vitepress/catalog.json`, 'utf8'))
const navigation = JSON.parse(await readFile(`${root}/.vitepress/navigation.json`, 'utf8'))
const examples = JSON.parse(await readFile('examples/manifest.json', 'utf8'))
const imports = { vue: Vue, vitepress: { withBase: path => `/cuda${path}` }, '../../catalog.json': catalog,
  '../../navigation.json': navigation, '../../../../examples/manifest.json': examples, '../reference.mjs': reference, '../home-data.mjs': homeData }
async function load(filename, id) {
  const { descriptor } = parse(await readFile(filename, 'utf8'), { filename })
  const compiled = compileScript(descriptor, { id, inlineTemplate: true })
  const code = compiled.content.replace(/^import\s+([\s\S]*?)\s+from\s+(['"])([^'"]+)\2[ \t]*;?[ \t]*(?:\n|$)/gm, (_, clause, quote, specifier) => {
    assert.ok(Object.hasOwn(imports, specifier), `Unhandled import ${specifier}`)
    return `const ${clause.trim().startsWith('{') ? clause.replace(/\bas\b/g, ':') : clause} = __imports[${JSON.stringify(specifier)}];\n`
  }).replace('export default', 'return')
  return new Function('__imports', code)(imports)
}
imports['@packages/theme/Icon.vue'] = await load(resolve('../../packages/theme/src/components/Icon.vue'), 'Icon')
const components = {}
const warnings = []
for (const name of ['Home', 'Explorer', 'LaunchLab']) {
  const component = await load(`${root}/.vitepress/theme/components/${name}.vue`, name)
  components[name] = component
  const app = Vue.createSSRApp(component)
  app.config.warnHandler = message => warnings.push(message)
  const html = await renderToString(app)
  assert.doesNotMatch(html, />undefined<|="undefined"/)
  for (const match of html.matchAll(/href="\/cuda([^"#]+)(?:#[^"]*)?"/g)) {
    const path = match[1]
    await readFile(resolve(root, path.slice(1) + (path.endsWith('/') ? 'index.md' : '.md')))
  }
  if (name === 'Home') {
    assert.match(html, /CUDA, /)
    assert.match(html, /1003 sums verified/)
    assert.match(html, /177 operations indexed/)
    assert.match(html, /role="tablist"/)
    assert.match(html, /nvcc -std=c\+\+17 -arch=sm_75 -O2 vector-add\.cu/)
  }
}
const Download = await load(`${root}/.vitepress/theme/components/Download.vue`, 'Download')
const downloadHtml = await renderToString(Vue.createSSRApp(Download, { file: 'vector-add.cu', label: 'Download source' }))
assert.match(downloadHtml, /href="\/cuda\/examples\/vector-add\.cu"/)
assert.match(downloadHtml, / download/)
assert.match(downloadHtml, /Download source/)
assert.deepEqual(warnings, [], 'SSR must have no Vue warnings')
// Exercise the real reactive component handlers without starting another dev server.
function node(type, text = '') { return Object.assign(new EventTarget(), { type, tagName: type.toUpperCase(), text, props: {}, children: [], parent: null, get options() { return this.children.filter(n => n.type === 'option') } }) }
const renderer = Vue.createRenderer({
  createElement: type => node(type), createText: text => node('#text', text), createComment: text => node('#comment', text),
  setText: (n, text) => { n.text = text }, setElementText: (n, text) => { n.text = text; n.children = [] },
  patchProp: (n, key, old, value) => { n.props[key] = value; if (key === 'value') n.value = value }, parentNode: n => n.parent,
  nextSibling: n => n.parent?.children[n.parent.children.indexOf(n) + 1],
  insert(n, parent, anchor) { if (n.parent) n.parent.children.splice(n.parent.children.indexOf(n), 1); const index = anchor ? parent.children.indexOf(anchor) : -1; parent.children.splice(index < 0 ? parent.children.length : index, 0, n); n.parent = parent },
  remove(n) { if (n.parent) n.parent.children.splice(n.parent.children.indexOf(n), 1); n.parent = null }
})
const find = (n, test) => test(n) ? n : n.children.map(child => find(child, test)).find(Boolean)
const text = n => n.text + n.children.map(text).join('')
const savedDocument = Object.getOwnPropertyDescriptor(globalThis, 'document')
const savedNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
let clipboard = ''
Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { clipboard: { writeText: async value => { clipboard = value } } } })
Object.defineProperty(globalThis, 'document', { configurable: true, value: { activeElement: null } })
try {
  const home = node('root'), homeApp = renderer.createApp(components.Home)
  homeApp.mount(home)
  const choose = find(home, n => n.type === 'button' && text(n) === 'Algorithms')
  choose.props.onClick(); await Vue.nextTick()
  assert.equal(choose.props['aria-selected'], true)
  assert.equal(choose.props.tabindex, 0)
  find(home, n => n.type === 'button' && text(n) === 'Debug').props.onClick(); await Vue.nextTick()
  assert.match(text(home), /nvcc -std=c\+\+17 -arch=sm_75 -g -G thrust\.cu -o thrust/)
  await find(home, n => n.props['aria-label'] === 'Copy compile command').props.onClick(); await Vue.nextTick()
  assert.equal(clipboard, 'nvcc -std=c++17 -arch=sm_75 -g -G thrust.cu -o thrust')
  assert.ok(find(home, n => n.props['aria-label'] === 'Command copied'))
  assert.match(text(home), /even square sum = 20/)
  assert.ok(find(home, n => n.props.href === '/cuda/library/thrust'))
  let prevented = false
  await choose.props.onKeydown({ key: 'Home', preventDefault: () => { prevented = true } }); await Vue.nextTick()
  assert.equal(prevented, true)
  assert.match(text(home), /1003 sums verified/)
  assert.match(text(home), /-g -G vector-add.cu/)
  assert.ok(!find(home, n => n.props['aria-label'] === 'Command copied'))
  const quickSearch = find(home, n => n.type === 'input')
  quickSearch.props['onUpdate:modelValue']('cudaMemcpyAsync'); await Vue.nextTick()
  assert.ok(find(home, n => n.props.href === '/cuda/runtime/memory#api'))
  assert.match(text(home), /1 suggested operations/)
  quickSearch.props['onUpdate:modelValue']('no-such-api'); await Vue.nextTick()
  assert.match(text(home), /No matching operations/)
  find(home, n => n.type === 'button' && text(n) === 'Clear search').props.onClick(); await Vue.nextTick()
  assert.match(text(home), /6 suggested operations/)
  homeApp.unmount()
  const explorer = node('root'), explorerApp = renderer.createApp(components.Explorer)
  explorerApp.mount(explorer)
  const input = find(explorer, n => n.type === 'input')
  input.props['onUpdate:modelValue']('cudaMemcpyAsync'); await Vue.nextTick()
  assert.match(text(explorer), /1 entries found/)
  assert.ok(find(explorer, n => n.props.href === '/cuda/runtime/memory#api'))
  const select = find(explorer, n => n.type === 'select')
  select.props['onUpdate:modelValue']('CCCL'); await Vue.nextTick()
  assert.match(text(explorer), /No matching entries/)
  find(explorer, n => n.type === 'button' && text(n) === 'Clear filters').props.onClick(); await Vue.nextTick()
  assert.match(text(explorer), /177 entries found · 30 shown/)
  find(explorer, n => n.type === 'button' && text(n) === 'Show more entries').props.onClick(); await Vue.nextTick()
  assert.match(text(explorer), /60 shown/)
  explorerApp.unmount()
  const lab = node('root'), labApp = renderer.createApp(components.LaunchLab)
  labApp.mount(lab)
  assert.match(text(lab), /3 blocks · 24 threads/)
  find(lab, n => n.type === 'input').props['onUpdate:modelValue']('33')
  find(lab, n => n.type === 'select').props['onUpdate:modelValue'](32)
  await Vue.nextTick()
  assert.match(text(lab), /2 blocks · 64 threads/)
  assert.match(text(lab), /31 skip it/)
  find(lab, n => n.type === 'input').props['onUpdate:modelValue']('-9'); await Vue.nextTick()
  assert.match(text(lab), /1 handle an element/)
  labApp.unmount()
} finally {
  if (savedNavigator) Object.defineProperty(globalThis, 'navigator', savedNavigator)
  else delete globalThis.navigator
  if (savedDocument) Object.defineProperty(globalThis, 'document', savedDocument)
  else delete globalThis.document
}
console.log('CUDA components verified: SSR/base paths, keyboard example tabs, compiler modes/copy, homepage API search/reset, explorer filters/pagination, and reactive thread arithmetic. Browser visual QA is separate.')
