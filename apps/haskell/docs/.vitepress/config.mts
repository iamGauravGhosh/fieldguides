import { defineFieldguideConfig } from '@tooling/vitepress'
import catalog from './catalog.json'
import navigation from './navigation.json'
import { createSidebar } from './sidebar.mjs'

const sidebar = createSidebar(navigation, catalog)

export default defineFieldguideConfig({
  title: 'Haskell Fieldguide',
  description: 'Haskell, clearly explained. A beginner-friendly language and library reference with worked examples, best practices, and GHC guidance.',
  lang: 'en-US', appearance: 'dark',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]],
  themeConfig: {
    logo: '/favicon.svg', siteTitle: 'Haskell',
    nav: [
      { text: 'Learn', link: '/learn/' },
      { text: 'Language', link: '/language/' },
      { text: 'Library', link: '/library/' },
      { text: 'GHC', link: '/ghc/' },
      { text: 'Recipes', link: '/recipes/' }
    ], sidebar,
    outline: { level: 2, label: 'In this guide' },
    docFooter: { prev: 'Previous guide', next: 'Keep learning' }
  }
})
