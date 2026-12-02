import { defineFieldguideConfig } from '@tooling/vitepress'
import catalog from './catalog.json'

const language = [
  ['', 'Language feature map'], ['symbols', 'Keyword & feature index'],
  ['coverage', 'C99 coverage & limits'], ['types', 'Types & declarations'],
  ['typedef', 'typedef & type aliases'], ['qualifiers', 'const, volatile & restrict'],
  ['declarations', 'Read declarations & source'], ['operators', 'Operators & conversions'],
  ['initialization', 'Initialization & compound literals'], ['constants', 'Constants & conversions'],
  ['control-flow', 'Decisions & loops'], ['functions', 'Functions & interfaces'],
  ['arrays', 'Arrays & strings'], ['pointers', 'Pointers & ownership'],
  ['aggregates', 'Structs, unions & enums'], ['enums-bitfields', 'Enum & bit-field rules'],
  ['modules', 'Headers, modules & inline'], ['preprocessor', 'The preprocessor'],
  ['storage', 'Scope, lifetime & linkage'], ['object-model', 'The object model'],
  ['advanced', 'Generics, alignment & atomics'], ['c23', 'What changed in C23']
]
const learning = [
  { text: 'Learning path', link: '/learn/' },
  { text: 'Your first C program', link: '/learn/first-program' },
  { text: 'Read function documentation', link: '/learn/reading-docs' },
  { text: 'Programs with multiple files', link: '/learn/multiple-files' },
  { text: 'Organize a project', link: '/learn/project-layout' },
  { text: 'Best practices', link: '/learn/best-practices' },
  { text: 'Undefined behavior', link: '/learn/undefined-behavior' },
  { text: 'Glossary', link: '/learn/glossary' }
]
const shortcuts = {
  text: 'Keep exploring', items: [
    { text: 'Language index', link: '/language/symbols' },
    { text: 'Standard library', link: '/library/' },
    { text: 'GCC & C versions', link: '/gcc/standards' },
    { text: 'Practical recipes', link: '/recipes/' },
    { text: 'Coverage & sources', link: '/about' }
  ]
}
const advanced = new Set(['storage', 'object-model', 'advanced', 'c23'])
const languageItem = ([link, text]: string[]) => ({ text, link: `/language/${link}` })
const sidebar = {
  '/learn/': [{ text: 'Learn C', items: learning }, shortcuts],
  '/language/': [
    { text: 'Find your way', items: language.slice(0, 3).map(languageItem) },
    { text: 'The fundamentals', items: language.slice(3).filter(([link]) => !advanced.has(link)).map(languageItem) },
    { text: 'Go deeper', collapsed: true, items: language.filter(([link]) => advanced.has(link)).map(languageItem) },
    shortcuts
  ],
  '/library/': [
    { text: 'Standard library', items: [
      { text: 'Browse headers', link: '/library/' },
      { text: 'Find a symbol', link: '/library/symbols' }
    ] },
    ...[...new Set(catalog.headers.map(header => header.category))].map(category => ({
      text: category, collapsed: true,
      items: catalog.headers.filter(header => header.category === category).map(header => ({
        text: `&lt;${header.name}.h&gt;`, link: `/library/${header.name}`
      }))
    })),
    shortcuts
  ],
  '/gcc/': [{ text: 'GCC & your project', items: [
    { text: 'Choose a C version', link: '/gcc/standards' },
    { text: 'Warnings & debugging', link: '/gcc/tooling' },
    { text: 'Build with GNU Make', link: '/gcc/makefiles' },
    { text: 'GNU C extensions', link: '/gcc/extensions' }
  ] }, shortcuts],
  '/recipes/': [{ text: 'Practical C', items: [
    { text: 'All recipes', link: '/recipes/' },
    { text: 'Parse a number', link: '/recipes/parse-number' },
    { text: 'Copy a file', link: '/recipes/file-copy' },
    { text: 'Sort and search records', link: '/recipes/sort-records' },
    { text: 'Grow a dynamic array', link: '/recipes/dynamic-array' },
    { text: 'Decode binary data', link: '/recipes/binary-data' }
  ] }, shortcuts],
  '/': [{ text: 'Start here', items: learning }, shortcuts]
}

export default defineFieldguideConfig({
  title: 'C Fieldguide',
  description: 'C, clearly explained. A C99-first language and standard library reference with practical examples, best practices, and GCC guidance.',
  lang: 'en-US',
  appearance: 'dark',
  cleanUrls: true,
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }], ['meta', { name: 'theme-color', content: '#141416' }]],
  markdown: { lineNumbers: true },
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'C Fieldguide',
    nav: [
      { text: 'Learn C', link: '/learn/', activeMatch: '/learn/' },
      { text: 'Language', link: '/language/', activeMatch: '/language/' },
      { text: 'Library', link: '/library/', activeMatch: '/library/' },
      { text: 'GCC', link: '/gcc/standards', activeMatch: '/gcc/' },
      { text: 'Recipes', link: '/recipes/' }
    ],
    sidebar,
    search: { provider: 'local', options: { detailedView: true } },
    outline: { level: 2, label: 'In this guide' },
    docFooter: { prev: 'Previous guide', next: 'Keep learning' }
  }
})
