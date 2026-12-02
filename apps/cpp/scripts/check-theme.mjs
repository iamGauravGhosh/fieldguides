import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as Vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMarkdownRenderer, resolveConfig } from 'vitepress'
import * as reference from '../docs/.vitepress/theme/reference.mjs'
import * as homeData from '../docs/.vitepress/theme/home-data.mjs'
import * as sidebar from '../docs/.vitepress/theme/sidebar.mjs'
const require = createRequire(import.meta.url)
const { parse, compileScript, compileStyle } = require('vue/compiler-sfc')
const root = resolve('docs'), theme = `${root}/.vitepress/theme`
const catalog = JSON.parse(await readFile(`${root}/.vitepress/catalog.json`, 'utf8'))
const language = JSON.parse(await readFile(`${root}/.vitepress/language-catalog.json`, 'utf8'))
const page = Vue.ref({ relativePath: 'library/vector.md' })
const warnings = [], cache = new Map()
const config = await resolveConfig('docs')
const markdown = await createMarkdownRenderer(root)
const imports = {
  vue: Vue, vitepress: { withBase: path => `/guide${path}`, useData: () => ({ page }) },
  '../catalog.json': catalog, '../language-catalog.json': language, './reference.mjs': reference, './home-data.mjs': homeData, './sidebar.mjs': sidebar,
  'vitepress/theme': { Layout: { setup(_, { slots }) { return () => Vue.h('main', Object.values(slots).flatMap(slot => slot())) } } }
}
async function load(name) {
  if (cache.has(name)) return cache.get(name)
  const filename = name === 'Icon' ? fileURLToPath(new URL('../../../packages/theme/src/components/Icon.vue', import.meta.url)) : `${theme}/${name}.vue`
  if (name !== 'Icon') imports['@packages/theme/Icon.vue'] = await load('Icon')
  if (name === 'SidebarTree') imports['./SidebarBranch.vue'] = await load('SidebarBranch')
  const { descriptor } = parse(await readFile(filename, 'utf8'), { filename })
  const compiled = compileScript(descriptor, { id: name, inlineTemplate: true })
  const code = compiled.content.replace(/^import\s+([\s\S]*?)\s+from\s+(['"])([^'"]+)\2[ \t]*;?[ \t]*(?:\n|$)/gm, (_, clause, quote, specifier) => {
    assert.ok(Object.hasOwn(imports, specifier), `Unhandled import ${specifier}`)
    return `const ${clause.trim().startsWith('{') ? clause.replace(/\bas\b/g, ':') : clause} = __imports[${JSON.stringify(specifier)}];\n`
  }).replace('export default', 'return')
  const component = new Function('__imports', code)(imports)
  cache.set(name, component)
  return component
}
async function checkLink(url) {
  if (!url.startsWith('/')) return
  const [path, anchor] = url.split('#')
  const source = await readFile(resolve(root, path.slice(1) + (path.endsWith('/') ? 'index.md' : '.md')), 'utf8')
  if (anchor) assert.ok(markdown.render(source).includes(`id="${anchor}"`), `Missing anchor ${url}`)
}
async function checkItems(items) { for (const item of items) { if (item.link) await checkLink(item.link); if (item.items) await checkItems(item.items) } }
await checkItems(config.site.themeConfig.nav)
assert.ok(Array.isArray(config.site.themeConfig.sidebar), 'Every documentation route must share one stable sidebar')
await checkItems(config.site.themeConfig.sidebar)
assert.equal(config.site.themeConfig.search.provider, 'local')
assert.equal(config.site.appearance, 'dark')
const Home = await load('Home'), Explorer = await load('Explorer'), Layout = await load('Layout'), SidebarTree = await load('SidebarTree')
for (const [component, props] of [[Home, {}], [Explorer, { mode: 'headers' }], [Explorer, { mode: 'symbols' }], [Explorer, { mode: 'language' }], [Layout, {}], [SidebarTree, { items: config.site.themeConfig.sidebar }]]) {
  const app = Vue.createSSRApp(component, props)
  app.config.warnHandler = message => warnings.push(message)
  const html = await renderToString(app)
  assert.doesNotMatch(html, />undefined<|="undefined"/, 'Undefined value in UI')
  for (const match of html.matchAll(/href="\/guide([^"]+)"/g)) await checkLink(match[1])
  if (component === Home) { assert.match(html, /107 standard headers indexed/); assert.match(html, /Hello, Ada!/); assert.match(html, /greeting\.cpp/); assert.match(html, /-std=c\+\+20/) }
  if (component === Home) {
    const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]))
    for (const match of html.matchAll(/aria-controls="([^"]+)"/g)) assert.ok(ids.has(match[1]), `Unresolved example panel ${match[1]}`)
    assert.match(html, /role="tablist"/)
  }
}
const css = await readFile(`${theme}/cpp.css`, 'utf8')
assert.deepEqual(compileStyle({ source: css, filename: 'cpp.css', id: 'cpp' }).errors, [])

// Exercise real Vue state and handlers without starting a browser or dev server.
function node(type, text = '') { return Object.assign(new EventTarget(), { type, tagName: type.toUpperCase(), text, props: {}, children: [], parent: null, get options() { return this.children.filter(n => n.type === 'option') } }) }
const renderer = Vue.createRenderer({
  insertStaticContent(content, parent, anchor) {
    const staticNode = node('#static', content)
    const index = anchor ? parent.children.indexOf(anchor) : -1
    parent.children.splice(index < 0 ? parent.children.length : index, 0, staticNode)
    staticNode.parent = parent
    return [staticNode, staticNode]
  },
  createElement: type => node(type), createText: text => node('#text', text), createComment: text => node('#comment', text),
  setText: (n, text) => { n.text = text }, setElementText: (n, text) => { n.text = text; n.children = [] },
  patchProp: (n, key, old, value) => { n.props[key] = value; if (key === 'value') n.value = value }, parentNode: n => n.parent,
  nextSibling: n => n.parent?.children[n.parent.children.indexOf(n) + 1],
  insert(n, parent, anchor) { if (n.parent) n.parent.children.splice(n.parent.children.indexOf(n), 1); const index = anchor ? parent.children.indexOf(anchor) : -1; parent.children.splice(index < 0 ? parent.children.length : index, 0, n); n.parent = parent },
  remove(n) { if (n.parent) n.parent.children.splice(n.parent.children.indexOf(n), 1); n.parent = null }
})
const find = (n, test) => test(n) ? n : n.children.map(child => find(child, test)).find(Boolean)
const all = (n, test) => [...(test(n) ? [n] : []), ...n.children.flatMap(child => all(child, test))]
const text = n => (n.text || '') + n.children.map(text).join('')
const saved = new Map(['document', 'navigator'].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]))
let clipboard = ''
try {
  Object.defineProperty(globalThis, 'document', { configurable: true, value: { activeElement: null } })
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { clipboard: { async writeText(value) { clipboard = value } } } })
  const container = node('root'), app = renderer.createApp(Explorer, { mode: 'headers' })
  app.config.warnHandler = message => warnings.push(message)
  app.mount(container)
  const countLinks = () => all(container, n => n.type === 'a' && n.props.class === 'reference-result').length
  assert.equal(countLinks(), 30)
  find(container, n => n.type === 'button' && text(n).startsWith('Show more')).props.onClick(); await Vue.nextTick()
  assert.equal(countLinks(), 60)
  const input = find(container, n => n.type === 'input'), select = find(container, n => n.type === 'select')
  input.props['onUpdate:modelValue']('expected'); await Vue.nextTick()
  assert.equal(countLinks(), 1)
  assert.ok(find(container, n => n.type === 'a' && n.props.href === '/guide/library/expected#header-expected'))
  select.props['onUpdate:modelValue']('C++20'); await Vue.nextTick()
  assert.match(text(container), /No matching entries/)
  find(container, n => n.type === 'button' && text(n) === 'Clear filters').props.onClick(); await Vue.nextTick()
  assert.equal(countLinks(), 30)
  input.props['onUpdate:modelValue']('vector'); await Vue.nextTick()
  find(container, n => n.type === 'button' && text(n) === 'Text').props.onClick(); await Vue.nextTick()
  assert.equal(countLinks(), 0)
  app.unmount()
  const homeContainer = node('root'), home = renderer.createApp(Home)
  home.config.warnHandler = message => warnings.push(message)
  home.mount(homeContainer)
  find(homeContainer, n => n.type === 'button' && text(n) === 'C++23').props.onClick(); await Vue.nextTick()
  assert.match(text(homeContainer), /-std=c\+\+23/)
  await find(homeContainer, n => n.type === 'button' && n.props['aria-label'] === 'Copy compile command').props.onClick(); await Vue.nextTick()
  assert.match(clipboard, /-std=c\+\+23.*greeting\.cpp/)
  assert.match(text(homeContainer), /Command copied/)
  globalThis.navigator.clipboard.writeText = async () => { throw new Error('Denied') }
  await find(homeContainer, n => n.type === 'button' && n.props['aria-label'] === 'Command copied').props.onClick(); await Vue.nextTick()
  assert.match(text(homeContainer), /Select and copy the command above/)
  const containersTab = find(homeContainer, n => n.type === 'button' && n.props.role === 'tab' && text(n) === 'Containers')
  containersTab.props.onClick(); await Vue.nextTick()
  assert.equal(containersTab.props['aria-selected'], true)
  assert.match(text(homeContainer), /vector-basics\.cpp/)
  assert.match(text(homeContainer), /\{10, 25, 30\}/)
  assert.match(text(homeContainer), /-std=c\+\+23 vector-basics\.cpp/)
  const quickSearch = find(homeContainer, n => n.type === 'input')
  quickSearch.props['onUpdate:modelValue']('no-such-cpp-header'); await Vue.nextTick()
  assert.match(text(homeContainer), /No matching headers/)
  find(homeContainer, n => n.type === 'button' && text(n) === 'Clear search').props.onClick(); await Vue.nextTick()
  assert.ok(!text(homeContainer).includes('No matching headers'))
  home.unmount()
  const sidebarContainer = node('root'), sidebarApp = renderer.createApp(SidebarTree, { items: config.site.themeConfig.sidebar })
  sidebarApp.config.warnHandler = message => warnings.push(message)
  sidebarApp.mount(sidebarContainer)
  const toggleNamed = name => find(sidebarContainer, n => n.type === 'button' && text(n) === name)
  const libraryToggle = toggleNamed('Standard library'), learnToggle = toggleNamed('Learn C++')
  assert.equal(libraryToggle.props['aria-expanded'], true, 'The initial page should be revealed on first render')
  assert.equal(learnToggle.props['aria-expanded'], false)
  page.value = { relativePath: 'learn/first-program.md' }; await Vue.nextTick()
  assert.equal(toggleNamed('Standard library'), libraryToggle, 'Navigation must preserve sidebar component instances')
  assert.equal(libraryToggle.props['aria-expanded'], true, 'Navigation must not close an open section')
  assert.equal(learnToggle.props['aria-expanded'], false, 'Navigation must not suddenly expand another section')
  assert.equal(find(sidebarContainer, n => n.type === 'a' && n.props.href === '/guide/learn/first-program').props['aria-current'], 'page')
  libraryToggle.props.onClick(); await Vue.nextTick()
  const libraryPanel = find(sidebarContainer, n => n.props.id === libraryToggle.props['aria-controls'])
  assert.equal(libraryPanel.props.inert, true, 'Collapsed links must be removed from keyboard interaction')
  assert.equal(libraryPanel.props['aria-hidden'], true)
  page.value = { relativePath: 'library/vector.md' }; await Vue.nextTick()
  assert.equal(libraryToggle.props['aria-expanded'], false, 'A manually closed section must stay closed')
  libraryToggle.props.onClick(); await Vue.nextTick()
  assert.equal(libraryPanel.props.inert, undefined)
  assert.equal(libraryPanel.props['aria-hidden'], false)
  sidebarApp.unmount()
} finally {
  for (const [key, descriptor] of saved) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor)
    else delete globalThis[key]
  }
}
assert.deepEqual(warnings, [])
console.log('C++ theme verified: stable sidebar navigation and disclosure state, inaccessible collapsed links, SSR with base paths, example tabs, search, filters, compiler selection, clipboard, Vue reactivity, and CSS parsing. Browser visual QA remains separate.')
