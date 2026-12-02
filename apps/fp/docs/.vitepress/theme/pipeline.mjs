/** Deliberately bounded teaching model: all arithmetic stays exact. */
export function parseInput(text) {
  if (!text.trim()) return { values: [], error: '' }
  const parts = text.split(',')
  if (parts.length > 24) return { values: [], error: 'Use at most 24 numbers.' }
  if (parts.some(part => !/^[+-]?\d+$/.test(part.trim()))) return { values: [], error: 'Use whole numbers separated by commas, with no empty entries.' }
  const values = parts.map(part => Number(part.trim()))
  if (values.some(n => !Number.isInteger(n) || n < -100 || n > 100)) return { values: [], error: 'Keep each number between -100 and 100.' }
  return { values, error: '' }
}

export function tracePipeline(values, keepEven = true, square = true) {
  const selected = keepEven ? values.filter(n => n % 2 === 0) : [...values]
  const mapped = square ? selected.map(n => n * n) : [...selected]
  return { input: [...values], selected, mapped, total: mapped.reduce((sum, n) => sum + n, 0) }
}
