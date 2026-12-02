import { readFile, mkdtemp, writeFile, rm, mkdir } from 'node:fs/promises'
import { join, resolve, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'

const compiler = process.env.GHC || 'ghc'
const required = process.argv.includes('--require-ghc') || process.env.CI === 'true'
const available = spawnSync(compiler, ['--numeric-version'], { encoding: 'utf8' })
if (available.error?.code === 'ENOENT') {
  if (required) throw new Error('GHC is required for example checks. Install GHC or set GHC to a compiler executable.')
  console.log('GHC unavailable: skipped type checks. Use check:examples --require-ghc in a compiler environment; CI requires GHC.')
  process.exit(0)
}
if (available.status !== 0) throw new Error(available.stderr || available.error?.message || 'GHC did not start')
const temp = await mkdtemp(join(tmpdir(), 'haskell-fieldguide-'))
let checked = 0
const failures = []
function check(files, include = []) {
  const result = spawnSync(compiler, ['-v0', '-XHaskell2010', '-Wall', '-fno-code', '-fforce-recomp', '-outputdir', temp, ...include.map(path => `-i${path}`), ...files], { encoding: 'utf8', timeout: 30000 })
  if (result.status !== 0) failures.push(`${files.join(', ')}\n${result.stderr || result.error?.message}`)
  checked++
}
try {
  const manifest = JSON.parse(await readFile('examples/manifest.json', 'utf8'))
  for (const item of manifest) {
    if (item.file.endsWith('/Guide/Stats.hs') || item.file.endsWith('/Guide/Greeting.hs')) continue
    check([resolve(item.file)], [resolve('examples/multi-module'), resolve('examples/hello-guide/src')])
  }
  const expressions = JSON.parse(await readFile('examples/library-expressions.json', 'utf8'))
  const shared = ['Foreign', 'Foreign.C.String', 'Data.Int', 'Data.Word']
  for (const [index, item] of expressions.entries()) {
    const file = join(temp, `Expression${index}.hs`)
    const imports = [...new Set([item.module, ...(item.module.startsWith('Foreign') ? shared : [] )])]
    // Avoid ambiguity between the historical Marshal.Error.void and other imports.
    const source = `module Expression${index} where\n${imports.map(m => `import ${m}`).join('\n')}\nexample = (${item.expression})\n`
    await writeFile(file, source)
    check([file])
  }
  // Keep the dependency-bearing ecosystem fragment honest as well.
  const ecosystem = await readFile('docs/library/ecosystem.md', 'utf8')
  const fragment = ecosystem.match(/```haskell\n([\s\S]*?)```/)[1]
  const extra = join(temp, 'Ecosystem.hs')
  await writeFile(extra, `module Ecosystem where\n${fragment}`)
  check([extra])
  if (failures.length) throw new Error(failures.join('\n\n'))
  console.log(`GHC ${available.stdout.trim()}: ${checked} program/expression groups type-checked; no executable generated or run.`)
} finally { await rm(temp, { recursive: true, force: true }) }
