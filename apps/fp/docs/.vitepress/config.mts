import { defineFieldguideConfig } from '@tooling/vitepress'

export default defineFieldguideConfig({
  title: 'Functional Programming Fieldguide',
  description: 'Learn functional programming through practical examples in C, C++, Haskell, Python, and TypeScript.',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]],
  themeConfig: {
    logo: '/favicon.svg', siteTitle: 'Functional',
    nav: [
      { text: 'Learn', link: '/learn/' },
      { text: 'Concepts', link: '/concepts/purity' },
      { text: 'Examples', link: '/examples/' },
      { text: 'Languages', link: '/languages/' },
      { text: 'Pipeline lab', link: '/lab' }
    ],
    sidebar: [
      { text: 'Start here', items: [
        { text: 'Learning path', link: '/learn/' },
        { text: 'A functional way of thinking', link: '/learn/thinking' },
        { text: 'Set up your language', link: '/learn/setup' }
      ] },
      { text: 'The core ideas', items: [
        { text: 'Pure functions', link: '/concepts/purity' },
        { text: 'Immutable data', link: '/concepts/immutability' },
        { text: 'Higher-order functions', link: '/concepts/higher-order' },
        { text: 'Function composition', link: '/concepts/composition' },
        { text: 'Map, filter, and fold', link: '/concepts/collections' },
        { text: 'Recursion', link: '/concepts/recursion' },
        { text: 'Errors as values', link: '/concepts/errors' },
        { text: 'Effects and evaluation', link: '/concepts/effects' }
      ] },
      { text: 'Practice', items: [
        { text: 'Compare the examples', link: '/examples/' },
        { text: 'Pipeline lab', link: '/lab' },
        { text: 'Exercises and solutions', link: '/exercises' }
      ] },
      { text: 'In your language', items: [
        { text: 'Language comparison', link: '/languages/' },
        { text: 'C', link: '/languages/c' },
        { text: 'C++', link: '/languages/cpp' },
        { text: 'Haskell', link: '/languages/haskell' },
        { text: 'Python', link: '/languages/python' },
        { text: 'TypeScript', link: '/languages/typescript' }
      ] },
      { text: 'Keep nearby', items: [
        { text: 'Glossary', link: '/glossary' },
        { text: 'Coverage and sources', link: '/about' }
      ] }
    ]
  }
})
