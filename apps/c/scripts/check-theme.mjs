import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as Vue from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMarkdownRenderer, resolveConfig } from 'vitepress'
import { examples, featuredRoutes, footerGroups, tokenizeC } from '../docs/.vitepress/theme/home-data.mjs'
import * as reference from '../docs/.vitepress/theme/reference.mjs'
import * as sculpture from '../docs/.vitepress/theme/sculpture.mjs'
import './check-sculpture.mjs'

const require = createRequire(import.meta.url)
const { parse, compileScript, compileStyle } = require('vue/compiler-sfc')
const root = resolve('docs')
const theme = resolve(root, '.vitepress/theme')
const sharedTheme = fileURLToPath(new URL('../../../packages/theme/src/', import.meta.url))
const catalog = JSON.parse(await readFile(resolve(root, '.vitepress/catalog.json'), 'utf8'))
const languageCatalog = JSON.parse(await readFile(resolve(root, '.vitepress/language-catalog.json'), 'utf8'))
const page = Vue.ref({ relativePath: 'library/stdio.md' })
const markdown = await createMarkdownRenderer(root)
const config = await resolveConfig('docs')
const failures = []
const missing = []

async function checkLink(url) {
  if (!url.startsWith('/')) return
  const [path, hash] = url.split('#')
  const file = resolve(root, `${path.slice(1)}${path.endsWith('/') ? 'index' : ''}.md`)
  try {
    const source = await readFile(file, 'utf8')
    if (hash) assert.ok(markdown.render(source).includes(`id="${hash}"`), `Missing anchor ${url}`)
  } catch (error) { missing.push(`${url}: ${error.message}`) }
}
async function checkNavigation(items) {
  for (const item of items) {
    if (item.link) await checkLink(item.link)
    if (item.items) await checkNavigation(item.items)
  }
}
await checkNavigation(config.site.themeConfig.nav)
for (const items of Object.values(config.site.themeConfig.sidebar)) await checkNavigation(items)
for (const item of [...examples, ...featuredRoutes, ...footerGroups.flatMap(group => group.links)]) await checkLink(item.link)
assert.deepEqual(missing, [], 'Navigation contains broken routes')
assert.equal(config.site.appearance, 'dark')
assert.match(await readFile(resolve(root, 'index.md'), 'utf8'), /markdownStyles: false/)

// Compile components in memory and render real Vue trees. The VitePress URL/data
// context is controlled here; browser layout and event behavior require browser QA.
const components = new Map()
async function component(name) {
  if (components.has(name)) return components.get(name)
  const file = name === 'components/Icon.vue' ? resolve(sharedTheme, 'components/Icon.vue') : resolve(theme, name)
  const text = await readFile(file, 'utf8')
  const { descriptor } = parse(text, { filename: file })
  const script = compileScript(descriptor, { id: name, inlineTemplate: true })
  const imports = {
    vue: Vue,
    vitepress: { withBase: path => path, useData: () => ({ page }) },
    '../../catalog.json': catalog,
    '../../language-catalog.json': languageCatalog,
    '../catalog.json': catalog,
    '../reference.mjs': reference,
    '../home-data.mjs': { examples, featuredRoutes, footerGroups, tokenizeC },
    '../sculpture.mjs': sculpture,
    '../assets/c-sculpture.obj?raw': await readFile(resolve(theme, 'assets/c-sculpture.obj'), 'utf8'),
    'vitepress/theme': { Layout: {
      setup(_, { slots }) { return () => Vue.h('main', Object.values(slots).flatMap(slot => slot())) }
    } }
  }
  if (name !== 'components/Icon.vue') imports['@packages/theme/Icon.vue'] = await component('components/Icon.vue')
  if (name === 'components/Home.vue') imports['./HeroSculpture.vue'] = await component('components/HeroSculpture.vue')
  const code = script.content.replace(/^import\s+([\s\S]*?)\s+from\s+(['"])([^'"]+)\2[ \t]*;?[ \t]*(?:\n|$)/gm,
    (_, clause, quote, specifier) => {
      assert.ok(Object.hasOwn(imports, specifier), `Unhandled component import ${specifier}`)
      const binding = clause.trim().startsWith('{') ? clause.replace(/\bas\b/g, ':') : clause
      return `const ${binding} = __imports[${JSON.stringify(specifier)}];\n`
    }).replace('export default', 'return')
  const output = new Function('__imports', code)(imports)
  components.set(name, output)
  return output
}
const Explorer = await component('components/Explorer.vue')
async function render(component, props = {}) {
  const app = Vue.createSSRApp(component, props)
  app.component('ReferenceExplorer', Explorer)
  app.config.warnHandler = message => failures.push(message)
  return renderToString(app)
}

const home = await render(await component('components/Home.vue'))
assert.match(home, /C, clearly/)
assert.match(home, /role="tablist"/)
assert.match(home, /id="compiler-command"/)
assert.match(home, /images\/c-sculpture\.png/)
assert.match(home, /EXPECTED OUTPUT/)
assert.match(home, /&lt;stdio\.h&gt;/)
assert.match(home, /Copy GCC command/)
assert.ok(!home.includes('<undefined.h>'))
const ids = [...home.matchAll(/\bid="([^"]+)"/g)].map(match => match[1])
assert.equal(new Set(ids).size, ids.length, 'Duplicate homepage ids')
for (const match of home.matchAll(/aria-controls="([^"]+)"/g)) assert.ok(ids.includes(match[1]), `Unresolved controlled panel ${match[1]}`)
const homeLinks = [...home.matchAll(/href="(\/[^"#]*)"/g)].map(match => match[1])
for (const link of new Set(homeLinks)) await checkLink(link)

// Mount the real hero component: SSR cannot reveal a failed onMounted startup
// or tell us whether the ready state exposes the pause control.
const lifecycleGlobals = ['window', 'document', 'requestAnimationFrame', 'cancelAnimationFrame', 'IntersectionObserver', 'ResizeObserver']
const savedGlobals = new Map(lifecycleGlobals.map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]))
const scheduled = new Map()
let frameId = 0
const drawingContext = { clearRect() {}, createImageData: (width, height) => ({ data: new Uint8ClampedArray(width * height * 4) }), putImageData() {} }
const motionPreference = Object.assign(new EventTarget(), { matches: false })
const host = type => Object.assign(new EventTarget(), {
  type, props: {}, children: [], parent: null, dataset: {},
  getContext: kind => kind === '2d' ? drawingContext : null,
  getBoundingClientRect: () => ({ width: 320, height: 320 }), setPointerCapture() {}
})
try {
  const globals = {
    window: Object.assign(new EventTarget(), { devicePixelRatio: 1, matchMedia: () => motionPreference }),
    document: Object.assign(new EventTarget(), { hidden: false }),
    requestAnimationFrame: callback => { scheduled.set(++frameId, callback); return frameId },
    cancelAnimationFrame: id => scheduled.delete(id),
    IntersectionObserver: undefined, ResizeObserver: undefined
  }
  for (const [key, value] of Object.entries(globals)) Object.defineProperty(globalThis, key, { configurable: true, value })
  const renderer = Vue.createRenderer({
    createElement: host,
    createText: text => Object.assign(host('#text'), { text }),
    createComment: text => Object.assign(host('#comment'), { text }),
    setText: (node, text) => { node.text = text },
    setElementText: (node, text) => { node.text = text; node.children = [] },
    patchProp: (node, key, previous, value) => { node.props[key] = value },
    parentNode: node => node.parent,
    nextSibling: node => node.parent?.children[node.parent.children.indexOf(node) + 1],
    insert(node, parent, anchor) {
      if (node.parent) node.parent.children.splice(node.parent.children.indexOf(node), 1)
      const index = anchor ? parent.children.indexOf(anchor) : -1
      parent.children.splice(index < 0 ? parent.children.length : index, 0, node)
      node.parent = parent
    },
    remove(node) { if (node.parent) node.parent.children.splice(node.parent.children.indexOf(node), 1); node.parent = null }
  })
  const container = host('root')
  const app = renderer.createApp(await component('components/HeroSculpture.vue'))
  const originalInfo = console.info
  try { console.info = () => {}; app.mount(container) } finally { console.info = originalInfo }
  await Vue.nextTick()
  const find = (node, predicate) => predicate(node) ? node : node.children.map(child => find(child, predicate)).find(Boolean)
  assert.ok(find(container, node => node.props['data-renderer'] === 'software' && node.props.class.includes('is-ready')), 'Hero never entered ready state without WebGL')
  assert.ok(find(container, node => node.type === 'canvas' && node.props['aria-hidden'] === false && node.props.tabindex === 0), 'Active 3D canvas is not keyboard-accessible')
  const pause = find(container, node => node.props['aria-label'] === 'Pause sculpture animation')
  assert.ok(pause, 'Mounted hero does not show Pause')
  pause.props.onClick()
  await Vue.nextTick()
  assert.equal(scheduled.size, 0, 'Pause button did not stop idle motion')
  const play = find(container, node => node.props['aria-label'] === 'Play sculpture animation')
  assert.ok(play, 'Pause button did not become Play')
  play.props.onClick()
  await Vue.nextTick()
  assert.equal(scheduled.size, 1, 'Play button did not resume idle motion')
  app.unmount()
  assert.equal(scheduled.size, 0, 'Unmounted hero kept animating')
} finally {
  for (const [key, descriptor] of savedGlobals) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor)
    else delete globalThis[key]
  }
}

const language = await render(Explorer, { compact: true, language: true })
assert.match(language, /typedef/)
assert.match(language, /Keyword/)
assert.ok(!language.includes('/language/advanced#generic-selection-c11'), 'C11-only entry leaked into C99 results')
const symbols = await render(Explorer, { compact: true, symbols: true })
assert.match(symbols, /printf/)
assert.match(symbols, /malloc/)
assert.match(symbols, /&lt;stdio.h&gt;/)

const Layout = await component('Layout.vue')
for (const [path, expected] of [['library/stdio.md', 'C90 onward'], ['library/stdatomic.md', 'C11 onward'], ['language/c23.md', 'C23'], ['gcc/extensions.md', 'GNU C']]) {
  page.value.relativePath = path
  assert.ok((await render(Layout)).includes(expected), `Wrong edition label for ${path}`)
}
for (const example of examples) {
  const reconstructed = tokenizeC(example.code).map(line => line.map(token => token.text).join('')).join('\n')
  assert.equal(reconstructed, example.code, `Tokenization changed ${example.file}`)
}

const css = await readFile(resolve(sharedTheme, 'styles.css'), 'utf8')
const style = compileStyle({ source: css, filename: 'style.css', id: 'theme' })
assert.deepEqual(style.errors, [], 'Theme CSS does not parse')
assert.ok(!css.includes('fonts.googleapis.com'), 'Theme should use its bundled fonts')
function luminance(hex) {
  const channels = hex.match(/[a-f\d]{2}/gi).map(value => parseInt(value, 16) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4)
  return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722
}
for (const block of [css.match(/:root\s*\{([^}]+)\}/)[1], css.match(/\.dark\s*\{([^}]+)\}/)[1]]) {
  const values = Object.fromEntries([...block.matchAll(/(--[\w-]+):\s*(#[a-f\d]{6})\s*;/gi)].map(match => [match[1], match[2]]))
  for (const color of ['--vp-c-text-1', '--vp-c-text-2', '--vp-c-text-3', '--cf-accent']) {
    const a = luminance(values[color]), b = luminance(values['--vp-c-bg'])
    const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05)
    assert.ok(ratio >= 4.5, `${color} contrast is ${ratio.toFixed(2)}:1`)
  }
}
assert.deepEqual(missing, [], 'Homepage contains broken links')
assert.deepEqual(failures, [], 'Vue SSR warnings')
console.log('Theme checks passed: SSR home/indexes/layout, mounted hero startup without WebGL, Pause/Play controls, navigation, C99 filtering, panel IDs, code escaping, edition labels, CSS parsing, and contrast. Browser visual verification remains separate.')
