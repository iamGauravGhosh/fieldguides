export const editions = ['C++98', 'C++11', 'C++14', 'C++17', 'C++20', 'C++23']
export function filterReference(items, query = '', category = 'All topics', edition = 'All editions') {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const limit = edition === 'All editions' ? Infinity : editions.indexOf(edition)
  return items.filter(item => {
    const searchable = [item.name, item.header, item.summary, item.category].filter(Boolean).join(' ').toLowerCase()
    return (category === 'All topics' || item.category === category)
      && (limit === Infinity || editions.indexOf(item.since) <= limit)
      && words.every(word => searchable.includes(word))
  })
}
