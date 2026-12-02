export const examples = [
  {
    id: 'pointers', label: 'Pointers', file: 'pointers.c',
    title: 'One object. Two ways to reach it.',
    description: 'A pointer refers to an object. Writing through that pointer changes the original value.',
    link: '/language/pointers', linkLabel: 'Understand pointers', output: '42\n',
    code: '#include <stdio.h>\n\nint main(void)\n{\n    int answer = 41;\n    int *pointer = &answer;\n\n    *pointer += 1;\n    printf("%d\\n", answer);\n    return 0;\n}',
    highlight: [6, 8],
    objects: [{ name: 'pointer', type: 'int *', value: '&answer', pointer: true }, { name: 'answer', type: 'int', value: '42' }],
    note: '*pointer and answer access the same object.'
  },
  {
    id: 'arrays', label: 'Arrays', file: 'arrays.c',
    title: 'A sequence with a boundary.',
    description: 'An array stores elements together. Its length tells you which indices are valid.',
    link: '/language/arrays', linkLabel: 'Explore arrays', output: '10 20 30\n',
    code: '#include <stddef.h>\n#include <stdio.h>\n\nint main(void)\n{\n    int values[] = { 10, 20, 30 };\n    size_t count = sizeof values / sizeof values[0];\n\n    printf("%d %d %d\\n", values[0], values[1], values[count - 1]);\n    return 0;\n}',
    highlight: [6, 7],
    objects: [{ name: 'values[0]', type: 'int', value: '10' }, { name: 'values[1]', type: 'int', value: '20' }, { name: 'values[2]', type: 'int', value: '30' }],
    note: 'Three elements. Valid indices: 0, 1, and 2.'
  },
  {
    id: 'structs', label: 'Structs', file: 'structs.c',
    title: 'Give related values a shape.',
    description: 'A struct groups named fields. A designated initializer makes the meaning of each value explicit.',
    link: '/language/aggregates', linkLabel: 'Learn about structs', output: '(3, 4)\n',
    code: '#include <stdio.h>\n\nstruct point { int x, y; };\n\nint main(void)\n{\n    struct point position = { .x = 3, .y = 4 };\n\n    printf("(%d, %d)\\n", position.x, position.y);\n    return 0;\n}',
    highlight: [3, 7],
    objects: [{ name: 'position.x', type: 'int', value: '3' }, { name: 'position.y', type: 'int', value: '4' }],
    note: 'Named fields, one struct value. Layout may include padding.'
  }
]

export const featuredRoutes = [
  { label: 'Your first C program', detail: 'Source, compiler, executable.', link: '/learn/first-program' },
  { label: 'Types, pointers, and ownership', detail: 'Know what your data means.', link: '/language/pointers' },
  { label: 'Headers and multiple files', detail: 'Turn a program into a project.', link: '/learn/multiple-files' }
]

export const footerGroups = [
  { title: 'Learn', links: [
    { label: 'Learning path', link: '/learn/' },
    { label: 'First program', link: '/learn/first-program' },
    { label: 'Project organization', link: '/learn/project-layout' }
  ] },
  { title: 'Reference', links: [
    { label: 'The language', link: '/language/symbols' },
    { label: 'Standard library', link: '/library/' },
    { label: 'Coverage & sources', link: '/about' }
  ] },
  { title: 'Go deeper', links: [
    { label: 'GCC & diagnostics', link: '/gcc/tooling' },
    { label: 'C versions', link: '/gcc/standards' },
    { label: 'Practical recipes', link: '/recipes/' }
  ] }
]

// Produce text tokens, never HTML, so example code remains escaped by Vue.
export function tokenizeC(code) {
  const pattern = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\/\/.*$|#\s*include\b|<[a-z_.]+\.h>|\b(?:int|void|return|struct|double|float|char|const|unsigned|size_t)\b|\b\d+(?:\.\d+)?\b|\b[a-zA-Z_]\w*(?=\())/gm
  return code.split('\n').map(line => {
    const tokens = []
    let cursor = 0
    pattern.lastIndex = 0
    for (const match of line.matchAll(pattern)) {
      if (match.index > cursor) tokens.push({ text: line.slice(cursor, match.index), type: 'plain' })
      const text = match[0]
      const type = text.startsWith('"') || text.startsWith("'") || text.startsWith('<') ? 'string'
        : text.startsWith('//') ? 'comment' : text.startsWith('#') ? 'directive'
        : /^\d/.test(text) ? 'number' : /^(int|void|return|struct|double|float|char|const|unsigned|size_t)$/.test(text) ? 'keyword' : 'function'
      tokens.push({ text, type })
      cursor = match.index + text.length
    }
    if (cursor < line.length) tokens.push({ text: line.slice(cursor), type: 'plain' })
    return tokens
  })
}
