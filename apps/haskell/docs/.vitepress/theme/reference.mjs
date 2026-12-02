export function filterEntries(entries, query = '', module = '', scope = '') {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return entries.filter(entry =>
    (!module || entry.module === module || entry.name === module) &&
    (!scope || entry.scope === scope) &&
    terms.every(term => [entry.name, entry.module, entry.summary, entry.signature, entry.package]
      .filter(Boolean).join(' ').toLowerCase().includes(term))
  )
}
