import { defineFieldguideConfig } from '@tooling/vitepress'
import catalog from './catalog.json'
import navigation from './navigation.json'
import { fileURLToPath } from 'node:url'
const links = (section: string, items: string[][]) => items.map(([slug, text]) => ({ text, link: `/${section}/${slug}` }))
const learning = { text: 'Learn C++', items: [{ text: 'Learning path', link: '/learn/' }, ...links('learn', navigation.learn)] }
const compiler = { text: 'GNU g++', items: links('gcc', [['standards', 'Choose a C++ edition'], ['tooling', 'Warnings and debugging'], ['makefiles', 'GNU Make projects'], ['extensions', 'GNU extensions']]) }
const languageGroups = [
  { text: 'Fundamentals', slugs: ['types', 'initialization', 'operators', 'control-flow', 'functions', 'references', 'arrays'] },
  { text: 'Working with types', slugs: ['classes', 'special-members', 'inheritance', 'operators-overloading'] },
  { text: 'Generic programming', slugs: ['templates', 'concepts', 'lambdas', 'constexpr'] },
  { text: 'Understand the details', slugs: ['scope', 'object-model', 'namespaces', 'preprocessor', 'declarations', 'attributes', 'exceptions'] },
  { text: 'Modern C++', slugs: ['modules', 'coroutines', 'cpp23', 'versions'] }
].map((group, index) => ({ text: group.text, collapsed: index !== 0, items: links('language', navigation.language.filter(([slug]) => group.slugs.includes(slug))) }))
const libraryNames: Record<string, string> = {
  list: 'Linked lists', unordered_map: 'Hash maps and sets', queue: 'Stacks and queues',
  memory_resource: 'Memory resources and allocators', utility: 'Pairs and small utilities',
  type_traits: 'Traits and type information', numeric: 'Numeric algorithms', cmath: 'Math and complex values',
  bit: 'Bits and bit sets', limits: 'Numeric types and limits', iostream: 'Console and stream basics',
  sstream: 'String and span streams', format: 'Formatting and printing', chrono: 'Time and calendars',
  locale: 'Locales and text conversion', thread: 'Threads and cancellation', mutex: 'Mutexes and locks',
  sync: 'Coordination and synchronized output', flat_map: 'Flat maps and sets',
  coroutine: 'Coroutines and generators', system_error: 'Error codes', exception: 'Exceptions',
  source_location: 'Locations and stack traces', 'c-compatibility': 'C interoperability', legacy: 'Legacy streams'
}
const libraryGroups = [...new Set(catalog.headers.map(item => item.category))].map(category => {
  const unique = new Map<string, { text: string; link: string }>()
  for (const header of catalog.headers.filter(item => item.category === category)) {
    const link = header.url.split('#')[0], slug = link.split('/').pop()!
    if (!unique.has(link)) unique.set(link, { text: libraryNames[slug] || `&lt;${header.name}&gt;`, link })
  }
  return { text: category, collapsed: true, items: [...unique.values()] }
})
export default defineFieldguideConfig({
  title: 'C++ Fieldguide',
  description: 'C++, clearly explained. A beginner-friendly language and standard library reference with practical examples, best practices, and GNU g++ guidance.',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]],
  vite: {
    resolve: {
      // Keep VitePress's responsive drawer, replacing only its navigation tree.
      alias: [{ find: /^.*\/VPSidebarGroup\.vue$/, replacement: fileURLToPath(new URL('./theme/SidebarTree.vue', import.meta.url)) }]
    }
  },
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'C++ FIELDGUIDE',
    nav: [{ text: 'Learn C++', link: '/learn/' }, { text: 'Language', link: '/language/' }, { text: 'Library', link: '/library/' }, { text: 'GNU g++', link: '/gcc/standards' }, { text: 'Recipes', link: '/recipes/' }],
    // One tree for every documentation route: following a link never swaps menus.
    sidebar: [
      { ...learning, collapsed: true },
      { text: 'Language', collapsed: true, items: [{ text: 'Feature map', link: '/language/' }, { text: 'Keyword and feature index', link: '/language/symbols' }, ...languageGroups] },
      { text: 'Standard library', collapsed: true, items: [
        { text: 'Choose a tool / browse headers', link: '/library/' }, { text: 'Find a symbol', link: '/library/symbols' }, { text: 'C .h interoperability', link: '/library/c-headers' }, ...libraryGroups
      ] },
      { ...compiler, collapsed: true },
      { text: 'Recipes', collapsed: true, items: [{ text: 'All recipes', link: '/recipes/' }, ...links('recipes', [['parse-number', 'Parse a number'], ['word-count', 'Count words'], ['sort-records', 'Sort and search records'], ['read-file', 'Read a text file'], ['work-queue', 'Coordinate a work queue']])] },
      { text: 'Coverage and sources', link: '/about' }
    ]
  }
})
