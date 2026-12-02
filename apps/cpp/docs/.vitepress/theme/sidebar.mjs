export function isCurrentPage(relativePath, link) {
  if (!link || !link.startsWith('/')) return false
  const normalize = path => path.split(/[?#]/)[0].replace(/(?:index)?\.md$/, '').replace(/\.html$/, '').replace(/\/$/, '')
  return normalize(`/${relativePath}`) === normalize(link)
}

export function containsPage(item, relativePath) {
  return isCurrentPage(relativePath, item.link) || (item.items || []).some(child => containsPage(child, relativePath))
}

export function sidebarLabel(text = '') {
  return text.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&')
}
