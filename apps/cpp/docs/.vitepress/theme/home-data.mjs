import examples from './home-examples.json' with { type: 'json' }
export { examples }

// Render source as Vue text tokens, so example content is never interpreted as HTML.
export function tokenize(code) {
  const pattern = /(#\s*include\s*<[^>]+>|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:int|const|auto|return|void|for|if|else|true|false|nullptr)\b|\bstd::\w+|\b\d+\b)/g
  const tokens = []
  let start = 0
  for (const match of code.matchAll(pattern)) {
    if (match.index > start) tokens.push({ text: code.slice(start, match.index), kind: 'plain' })
    const text = match[0]
    const kind = text.startsWith('#') ? 'include' : text.startsWith('//') ? 'comment' : /^["']/.test(text) ? 'string' : text.startsWith('std::') ? 'type' : /^\d/.test(text) ? 'number' : 'keyword'
    tokens.push({ text, kind })
    start = match.index + text.length
  }
  if (start < code.length) tokens.push({ text: code.slice(start), kind: 'plain' })
  return tokens
}
