// Compiled example execution belongs to CI, per the workspace policy.
import assert from 'node:assert/strict'
import { readFile, mkdtemp, writeFile, mkdir, rm } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'
if (process.env.CI !== 'true') throw new Error('Compiled example execution is CI-only; use check:examples for local type checks.')
const compiler = process.env.GHC || 'ghc'
const temp = await mkdtemp(join(tmpdir(), 'haskell-run-'))
const cases = {
  'examples/programs/Hello.hs': [{ input: 'Ada\n', output: 'What is your name?\nHello, Ada!\n' }],
  'examples/programs/Echo.hs': [{ input: 'haskell\n', output: 'Say something:\nhAskell\n' }],
  'examples/programs/MissingFile.hs': [{ output: 'Could not read the first line\n' }],
  'examples/programs/CAbs.hs': [{ output: '7\n' }],
  'examples/programs/StrictSum.hs': [{ output: '5050\n' }],
  'examples/programs/Threads.hs': [{ output: '5050\n' }],
  'examples/programs/Tests.hs': [{ output: 'All checks passed\n' }],
  'examples/multi-module/Main.hs': [{ output: 'Just 20.0\nNothing\n' }],
  'examples/hello-guide/app/Main.hs': [{ output: 'Hello, Ada!\n' }],
  'examples/hello-guide/test/Main.hs': [{ output: 'Greeting tests passed\n' }],
  'examples/programs/ParseInput.hs': [
    { input: '12\n', output: 'How many?\nAccepted 12\n' },
    { input: '0\n', output: 'How many?\nCount must be positive.\n' },
    { input: '1001\n', output: 'How many?\nCount must be at most 1000.\n' },
    { input: '12x\n', output: 'How many?\nEnter a whole number.\n' },
    { input: '\n', output: 'How many?\nEnter a whole number.\n' }
  ],
  'examples/programs/FileSummary.hs': [{ output: '2 lines, 5 words\n' }],
  'examples/programs/SortRecords.hs': [{ output: '["Ada","Alan","Grace"]\n["Grace","Alan","Ada"]\n["Ada","Alan","Grace"]\n' }],
  'examples/programs/WordFrequency.hs': [{ output: '[("clear",1),("fun",1),("haskell",2),("is",2)]\n' }],
  'examples/programs/Cli.hs': [
    { args: ['12'], output: '144\n' },
    { args: [], output: '', error: 'Usage: square NUMBER\n', status: 1 },
    { args: ['-2'], output: '', error: 'Expected a whole number from 0 to 1000000.\n', status: 1 },
    { args: ['12', 'extra'], output: '', error: 'Usage: square NUMBER\n', status: 1 }
  ],
  'examples/programs/OptionalWorkflow.hs': [{ output: 'Just "ada@example.test"\nNothing\nNothing\nJust ("Ada","Grace")\n' }]
}
try {
  const manifest = JSON.parse(await readFile('examples/manifest.json', 'utf8'))
  const mains = []
  for (const item of manifest) if (/module Main where/.test(await readFile(item.file, 'utf8'))) mains.push(item.file)
  assert.deepEqual(Object.keys(cases).sort(), mains.sort(), 'Each complete executable must have a behavior scenario')
  let count = 0
  for (const [index, [file, scenarios]] of Object.entries(cases).entries()) {
    const folder = join(temp, String(index)); await mkdir(folder)
    const binary = join(folder, 'example')
    const result = spawnSync(compiler, ['-v0','-XHaskell2010','-Wall','-fforce-recomp','-outputdir',folder,`-i${resolve('examples/multi-module')}`,`-i${resolve('examples/hello-guide/src')}`,resolve(file),'-o',binary], { encoding: 'utf8', timeout: 60000 })
    assert.equal(result.status, 0, `${file}: ${result.stderr || result.error?.message}`)
    await writeFile(join(folder, 'sample.txt'), 'hello haskell\none more line\n')
    for (const test of scenarios) {
      const run = spawnSync(binary, test.args || [], { cwd: folder, input: test.input || '', encoding: 'utf8', timeout: 10000 })
      assert.equal(run.status, test.status || 0, `${file}: ${run.stderr || run.error?.message}`)
      assert.equal(run.stdout, test.output, `${file}: stdout`)
      assert.equal(run.stderr, test.error || '', `${file}: stderr`)
      count++
    }
  }
  console.log(`${count} behavior scenarios passed for ${mains.length} complete Haskell programs.`)
} finally { await rm(temp, { recursive: true, force: true }) }
