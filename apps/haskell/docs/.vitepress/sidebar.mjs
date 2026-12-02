/** One navigation tree for every documentation page and the document footer. */
export function createSidebar(navigation, catalog) {
  return [
    { text: 'Learn Haskell', collapsed: false, items: navigation.learn },
    { text: 'Language', collapsed: false, items: navigation.language },
    { text: 'Library', collapsed: false, items: [
      { text: 'Browse modules', link: '/library/' },
      { text: 'Find a symbol', link: '/library/symbols' },
      { text: 'Numbers & classes', link: '/library/numbers' },
      { text: 'Other packages', link: '/library/ecosystem' },
      ...['Standard modules', 'Foreign interface', 'Modern base'].map((text, index) => ({
        text, collapsed: false,
        items: catalog.modules.filter(m => index === 2
          ? m.scope === 'Modern base'
          : m.scope === 'Haskell 2010' && m.name.startsWith('Foreign') === (index === 1)
        ).map(m => ({ text: m.name, link: m.url }))
      }))
    ] },
    { text: 'GHC & tooling', collapsed: false, items: navigation.ghc },
    { text: 'Recipes', collapsed: false, items: navigation.recipes },
    { text: 'Coverage & sources', link: '/about' }
  ]
}

export function pageLink(relativePath) {
  const path = `/${relativePath}`.replace(/(?:index)?\.md$/, '')
  return path === '/' ? path : path.replace(/\/$/, '')
}

export function containsPage(item, currentLink) {
  return Boolean(item.link && item.link.replace(/\/$/, '') === currentLink.replace(/\/$/, '')) ||
    Boolean(item.items?.some(child => containsPage(child, currentLink)))
}
