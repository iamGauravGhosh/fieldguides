export const editions = ['C90', 'C95', 'C99', 'C11', 'C17', 'C23']

export function filterReference(items, query, category, version) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return items.filter(item => {
    const searchable = `${item.name} ${item.header || ''} ${item.summary} ${item.keywords || ''}`.toLowerCase()
    return terms.every(term => searchable.includes(term)) &&
      (category === 'All topics' || item.category === category) &&
      (version === 'All versions' || editions.indexOf(item.since) <= editions.indexOf(version))
  })
}
