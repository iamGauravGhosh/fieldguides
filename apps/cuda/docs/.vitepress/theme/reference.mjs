export function filterEntries(entries, query = '', group = '') {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return entries.filter(entry => (!group || entry.group === group)
    && words.every(word => `${entry.name} ${entry.summary} ${entry.group}`.toLowerCase().includes(word)))
}

// Bounded to small educational inputs; this models index arithmetic, not GPU scheduling.
export function launchModel(elements, threads) {
  const n = Math.min(4096, Math.max(1, Math.trunc(Number(elements) || 1)))
  const width = Math.min(256, Math.max(1, Math.trunc(Number(threads) || 1)))
  const blocks = Math.ceil(n / width)
  return { elements: n, threads: width, blocks, launched: blocks * width,
    guarded: blocks * width - n,
    preview: Array.from({ length: Math.min(blocks * width, 64) }, (_, index) => ({
      index, block: Math.floor(index / width), lane: index % width, active: index < n
    })) }
}
