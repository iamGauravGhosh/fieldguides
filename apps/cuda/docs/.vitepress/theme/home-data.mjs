export const samples = [
  {
    "name": "vector-add",
    "title": "Kernels",
    "file": "vector-add.cu",
    "code": "__global__ void add(const int* a, const int* b,\n                    int* c, int n) {\n    int i = blockIdx.x * blockDim.x + threadIdx.x;\n    if (i < n) c[i] = a[i] + b[i];\n}\n\nconst int threads = 128;\nconst int blocks = (n + threads - 1) / threads;\nadd<<<blocks, threads>>>(da, db, dc, n);",
    "output": "1003 sums verified: 2 + 3 = 5",
    "link": "/learn/first-program"
  },
  {
    "name": "grid-stride",
    "title": "Indexing",
    "file": "grid-stride.cu",
    "code": "__global__ void fill(int* output, int n) {\n    for (int i = blockIdx.x * blockDim.x + threadIdx.x;\n         i < n; i += blockDim.x * gridDim.x)\n        output[i] = 2 * i;\n}\n\nfill<<<2, 128>>>(d, n);",
    "output": "1003 grid-stride values verified",
    "link": "/language/indexing"
  },
  {
    "name": "thrust",
    "title": "Algorithms",
    "file": "thrust.cu",
    "code": "thrust::sort(values.begin(), values.end());\n\nthrust::transform(values.begin(), values.end(),\n                  values.begin(), Square{});\nauto end = thrust::copy_if(\n    values.begin(), values.end(), selected.begin(), Even{});\n\nint total = thrust::reduce(\n    selected.begin(), end, 0, thrust::plus<int>{});",
    "output": "even square sum = 20",
    "link": "/library/thrust"
  }
]

// Token text is rendered through Vue interpolation; source is never treated as HTML.
export function tokenize(code) {
  const pattern = /(#[^\n]*|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:__global__|__device__|__host__|int|float|const|auto|return|void|for|if|else|true|false|nullptr)\b|\b(?:thrust::\w+|(?:blockIdx|blockDim|gridDim|threadIdx)\.[xyz])|\b\d+\b)/g
  const tokens = []
  let start = 0
  for (const match of code.matchAll(pattern)) {
    if (match.index > start) tokens.push({ text: code.slice(start, match.index), kind: 'plain' })
    const text = match[0]
    const kind = text.startsWith('#') ? 'include' : text.startsWith('//') ? 'comment' : /^["']/.test(text) ? 'string' : /^(?:thrust::|blockIdx|blockDim|gridDim|threadIdx)/.test(text) ? 'type' : /^\d/.test(text) ? 'number' : 'keyword'
    tokens.push({ text, kind })
    start = match.index + text.length
  }
  if (start < code.length) tokens.push({ text: code.slice(start), kind: 'plain' })
  return tokens
}
