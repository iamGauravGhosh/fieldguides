import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import * as Vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import { resolveConfig } from 'vitepress'
import * as reference from '../docs/.vitepress/theme/reference.mjs'
import * as sidebar from '../docs/.vitepress/sidebar.mjs'
const require = createRequire(import.meta.url)
const { parse, compileScript, compileStyle } = require('vue/compiler-sfc')
const root = resolve('docs')
const catalog = JSON.parse(await readFile(`${root}/.vitepress/catalog.json`, 'utf8'))
const navigation = JSON.parse(await readFile(`${root}/.vitepress/navigation.json`, 'utf8'))
const page = Vue.ref({ relativePath: 'learn/first-program.md' })
const warnings = []
const config = await resolveConfig('docs')
const imports = { vue: Vue, vitepress: { withBase: path => `/guide${path}`, useData: () => ({ page }) }, '../../catalog.json': catalog, '../reference.mjs': reference, '../../navigation.json': navigation, '../../sidebar.mjs': sidebar }
async function load(name) {
  const filename = `${root}/.vitepress/theme/components/${name}.vue`
  const { descriptor } = parse(await readFile(filename, 'utf8'), { filename })
  const compiled = compileScript(descriptor, { id: name, inlineTemplate: true })
  const code = compiled.content.replace(/^import\s+([\s\S]*?)\s+from\s+(['"])([^'"]+)\2[ \t]*;?[ \t]*(?:\n|$)/gm, (_, clause, quote, specifier) => {
    assert.ok(Object.hasOwn(imports, specifier), `Unhandled import ${specifier}`)
    return `const ${clause.trim().startsWith('{') ? clause.replace(/\bas\b/g, ':') : clause} = __imports[${JSON.stringify(specifier)}];\n`
  }).replace('export default', 'return')
  return new Function('__imports', code)(imports)
}
const Home = await load('Home')
const Explorer = await load('Explorer')
imports['./SidebarSection.vue'] = await load('SidebarSection')
const Sidebar = await load('Sidebar')
for (const [component, props] of [[Home, {}], [Explorer, {}], [Explorer, { modules: true }], [Sidebar, {}]]) {
  const app = Vue.createSSRApp(component, props)
  app.config.warnHandler = message => warnings.push(message)
  const html = await renderToString(app)
  assert.ok(!html.includes('undefined'), 'Undefined value in rendered UI')
  for (const match of html.matchAll(/href="\/guide([^"#]+)(?:#[^"]*)?"/g)) {
    const path = match[1]
    await readFile(resolve(root, path.slice(1) + (path.endsWith('/') ? 'index.md' : '.md')), 'utf8')
  }
}
assert.deepEqual(warnings, [])
assert.match(await readFile(`${root}/index.md`, 'utf8'), /markdownStyles: false/)
const css = await readFile(`${root}/.vitepress/theme/haskell.css`, 'utf8')
assert.deepEqual(compileStyle({ source: css, filename: 'haskell.css', id: 'haskell' }).errors, [])
async function checkItems(items) { for (const item of items) { if (item.link) await readFile(resolve(root, item.link.slice(1) + (item.link.endsWith('/') ? 'index.md' : '.md'))); if (item.items) await checkItems(item.items) } }
await checkItems(config.site.themeConfig.nav)
assert.ok(Array.isArray(config.site.themeConfig.sidebar), 'The sidebar must stay the same across documentation routes')
await checkItems(config.site.themeConfig.sidebar)
for (const relative of ['learn/index.md', 'language/functions.md', 'library/data-list.md', 'ghc/cabal.md', 'recipes/cli.md', 'about.md']) {
  assert.ok(config.site.themeConfig.sidebar.some(item => sidebar.containsPage(item, sidebar.pageLink(relative))), `Page missing from the shared navigation: ${relative}`)
}
// A Vue custom renderer checks actual reactive event handlers without a browser.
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
let clipboardText = ''
Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { clipboard: { writeText: async value => { clipboardText = value } } } })
Object.defineProperty(globalThis, 'document', { configurable: true, value: { activeElement: null } })
try {
const homeContainer = node('root')
const homeApp = renderer.createApp(Home); homeApp.mount(homeContainer)
assert.ok(!find(homeContainer, n => n.type === 'canvas'), 'The homepage must not render the removed 3D visual')
assert.ok(!find(homeContainer, n => n.type === 'img'), 'The hero must not use a static image')
const commandCheck = find(homeContainer, n => n.type === 'button' && text(n) === 'Check')
commandCheck.props.onClick(); await Vue.nextTick()
assert.match(text(homeContainer), /ghc -Wall -fno-code Main.hs/)
await find(homeContainer, n => n.props['aria-label'] === 'Copy command').props.onClick(); await Vue.nextTick()
assert.equal(clipboardText, 'ghc -Wall -fno-code Main.hs')
assert.ok(find(homeContainer, n => n.props['aria-label'] === 'Command copied'))
const choose = find(homeContainer, n => n.type === 'button' && text(n) === 'Choose')
choose.props.onClick(); await Vue.nextTick()
assert.match(text(homeContainer), /firstOr fallback/)
assert.equal(choose.props['aria-pressed'], true)
const validate = find(homeContainer, n => n.type === 'button' && text(n) === 'Validate')
validate.props.onClick(); await Vue.nextTick()
assert.match(text(homeContainer), /Just \[12,34\]/)
homeApp.unmount()
// Invoke the actual v-model update handler on the mounted input.
const container = node('root')
const explorerApp = renderer.createApp(Explorer); explorerApp.mount(container)
const input = find(container, n => n.type === 'input')
input.props['onUpdate:modelValue']('readMaybe'); await Vue.nextTick()
assert.match(text(container), /2 symbols found/)
assert.ok(find(container, n => n.type === 'a' && n.props.href === '/guide/library/text-read#entry-1'))
input.props['onUpdate:modelValue']('no-such-fieldguide-symbol'); await Vue.nextTick()
assert.match(text(container), /No results/)
find(container, n => n.type === 'button' && text(n) === 'Clear filters').props.onClick(); await Vue.nextTick()
assert.ok(!text(container).includes('No results'))
explorerApp.unmount()
const sidebarContainer = node('root')
const sidebarApp = renderer.createApp(Sidebar); sidebarApp.mount(sidebarContainer)
const group = name => find(sidebarContainer, n => n.type === 'button' && text(n) === name)
const allGroups = ['Learn Haskell','Language','Library','Standard modules','Foreign interface','Modern base','GHC & tooling','Recipes']
for (const name of allGroups) assert.equal(group(name).props['aria-expanded'], true, `${name} should start expanded`)
const learningButton = group('Learn Haskell')
const languageButton = group('Language')
languageButton.props.onClick(); await Vue.nextTick()
assert.equal(languageButton.props['aria-expanded'], false)
assert.equal(find(sidebarContainer, n => n.props.id === 'hs-nav-1-panel').props.inert, true)
assert.equal(learningButton.props['aria-expanded'], true, 'Collapsing one group must not affect another')
const tree = find(sidebarContainer, n => n.props.class === 'hs-sidebar-tree')
page.value = { relativePath: 'language/functions.md' }; await Vue.nextTick()
assert.equal(find(sidebarContainer, n => n.props.class === 'hs-sidebar-tree'), tree)
assert.equal(group('Learn Haskell'), learningButton)
assert.equal(group('Language').props['aria-expanded'], false, 'Navigation must respect a manually collapsed section')
assert.ok(find(sidebarContainer, n => n.props.href === '/guide/language/functions' && n.props['aria-current'] === 'page'))
languageButton.props.onClick(); await Vue.nextTick()
assert.equal(group('Language').props['aria-expanded'], true)
page.value = { relativePath: 'library/data-list.md' }; await Vue.nextTick()
for (const name of allGroups) assert.equal(group(name).props['aria-expanded'], true)
assert.ok(find(sidebarContainer, n => n.props.href === '/guide/library/data-list' && n.props['aria-current'] === 'page'))
sidebarApp.unmount()
} finally {
  if (savedNavigator) Object.defineProperty(globalThis, 'navigator', savedNavigator)
  else delete globalThis.navigator
  if (savedDocument) Object.defineProperty(globalThis, 'document', savedDocument)
  else delete globalThis.document
}
console.log('Haskell theme verified: SSR, stable sidebar across routes, independent disclosures, collapsed focus safety, routes/base paths, example selection, command switching/copy, search/empty/reset behavior, Vue reactivity, and CSS parsing. Browser visual QA remains separate.')
