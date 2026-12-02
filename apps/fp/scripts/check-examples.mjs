import assert from 'node:assert/strict'
import { readFile, mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const catalog = JSON.parse(await readFile(new URL('../docs/.vitepress/theme/examples.json', import.meta.url), 'utf8'))
const run = process.argv.includes('--run')
if (run && !process.env.CI) throw new Error('Compiled example execution is CI-only. Run the regular check for syntax-only validation.')
const temporary = await mkdtemp(join(tmpdir(), 'fp-examples-'))
const tools = { c: process.env.CC || 'gcc', cpp: process.env.CXX || 'g++', haskell: process.env.GHC || 'ghc', python: 'python3', typescript: process.execPath }
const available = new Map()
for (const [language, executable] of Object.entries(tools)) {
  const result = spawnSync(executable, ['--version'], { encoding: 'utf8' })
  const present = !result.error && result.status === 0
  available.set(language, present)
  if (!present) {
    assert.ok(!process.env.CI, `${language}: required CI compiler missing: ${executable}`)
    console.log(`SKIP ${language}: ${executable} unavailable; syntax not checked.`)
  }
}
let checked = 0
function command(executable, args, cwd) {
  const result = spawnSync(executable, args, { cwd, encoding: 'utf8', timeout: 60_000 })
  assert.equal(result.status, 0, `${executable} ${args.join(' ')}\n${result.error || ''}\n${result.stdout}\n${result.stderr}`)
  return result.stdout.replace(/\r\n/g, '\n').trimEnd()
}
try {
  for (const example of catalog.examples) for (const language of catalog.languages) {
    if (!available.get(language.id)) continue
    const folder = join(temporary, example.id, language.id)
    await mkdir(folder, { recursive: true })
    const file = join(folder, language.file)
    await writeFile(file, example.sources[language.id])
    let output
    if (language.id === 'c' || language.id === 'cpp') {
      const executable = join(folder, 'demo')
      const flags = [language.id === 'c' ? '-std=c99' : '-std=c++20', '-Wall', '-Wextra', '-Werror', '-pedantic']
      command(tools[language.id], [...flags, ...(run ? [file, '-o', executable] : ['-fsyntax-only', file])], folder)
      if (run) output = command(executable, [], folder)
    } else if (language.id === 'haskell') {
      const executable = join(folder, 'demo')
      command(tools.haskell, ['-XHaskell2010', '-Wall', '-Werror', ...(run ? [file, '-o', executable] : ['-fno-code', '-fno-write-interface', file]), '-outputdir', folder], folder)
      if (run) output = command(executable, [], folder)
    } else if (language.id === 'python') {
      command(tools.python, ['-c', 'import ast, pathlib, sys; ast.parse(pathlib.Path(sys.argv[1]).read_text())', file], folder)
      if (run) output = command(tools.python, [file], folder)
    } else {
      const tsc = require.resolve('typescript/lib/tsc.js')
      command(tools.typescript, [tsc, '--strict', '--target', 'ES2020', '--module', 'commonjs', '--skipLibCheck', ...(run ? ['--outDir', resolve(folder, 'out')] : ['--noEmit']), file], folder)
      if (run) output = command(process.execPath, [join(folder, 'out/main.js')], folder)
    }
    if (run) assert.equal(output, example.outputs?.[language.id] ?? example.output, `Unexpected output: ${example.id}/${language.id}`)
    checked++
  }
} finally {
  await rm(temporary, { recursive: true, force: true })
}
console.log(`${checked} programs ${run ? 'compiled/executed with expected output' : 'syntax-checked without producing executables'} (${catalog.examples.length} concepts × ${catalog.languages.length} languages).`)
