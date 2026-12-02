import assert from 'node:assert/strict'
import { readFile, mkdtemp, rm, access } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'

const run = process.argv.includes('--run')
const compile = run || process.argv.includes('--compile')
if (compile && !process.env.CI) throw new Error('Compilation/linking and execution are CI-only. Use pnpm check locally.')
if (!compile && process.env.CUDA_SKIP_COMPILER === '1') {
  console.log('CUDA compiler checks explicitly deferred to the dedicated CUDA CI job (CUDA_SKIP_COMPILER=1).')
  process.exit(0)
}
const nvcc = process.env.NVCC || 'nvcc'
const arch = process.env.CUDA_ARCH || 'sm_75'
assert.match(arch, /^sm_\d+[a-z]?$/, 'CUDA_ARCH must be a real NVCC architecture such as sm_75')
const host = process.env.CUDA_HOST_CXX ? ['-ccbin', process.env.CUDA_HOST_CXX] : []
const help = spawnSync(nvcc, ['--help'], { encoding: 'utf8', timeout: 15000 })
if (help.error?.code === 'ENOENT') {
  if (process.env.CI) throw new Error('NVCC is required in CUDA validation CI.')
  console.log('NVCC unavailable: compiler checks explicitly skipped; documentation checks still run. Install a toolkit or set NVCC.')
  process.exit(0)
}
assert.equal(help.status, 0, help.error?.message || help.stderr)
const syntax = help.stdout.includes('--fdevice-syntax-only')
const manifest = JSON.parse(await readFile('examples/manifest.json', 'utf8'))
const scratch = await mkdtemp(join(tmpdir(), 'cuda-fieldguide-'))
let checked = 0
function command(args) {
  const result = spawnSync(nvcc, args, { encoding: 'utf8', timeout: 120000, maxBuffer: 2 * 1024 * 1024 })
  assert.equal(result.status, 0, `${nvcc} ${args.join(' ')}\n${result.error?.message || ''}\n${result.stdout}\n${result.stderr}`)
}
function execute(file, expected) {
  const result = spawnSync(file, [], { encoding: 'utf8', timeout: 45000 })
  assert.equal(result.status, 0, `${file}: ${result.error?.message || result.stderr}`)
  assert.equal(result.stdout, expected, `${file}: unexpected output`)
}
try {
  const flags = ['-std=c++17', `-arch=${arch}`, ...host]
  for (const item of manifest) {
    const source = resolve('examples', item.file)
    const output = join(scratch, item.file.replace(/\.cu$/, ''))
    if (compile) {
      command([...flags, '-O2', '-lineinfo', source, ...item.libs.map(lib => `-l${lib}`), '-o', output])
      if (run) execute(output, item.expected)
    } else if (syntax) {
      command([...flags, '--fdevice-syntax-only', '-Xcompiler=-fsyntax-only', '-c', source, '-o', join(scratch, 'unused.o')])
      await assert.rejects(access(join(scratch, 'unused.o')), 'Syntax checks must not emit object code')
    } else {
      // NVCC 13.0 has no device syntax-only option. Be explicit about this weaker check.
      command([...flags, '-E', source, '-o', join(scratch, 'preprocessed.ii')])
    }
    checked++
  }
  const sources = ['main.cu', 'math.cu'].map(file => resolve('examples/separate', file))
  if (compile) {
    const output = join(scratch, 'separate')
    command([...flags, '-rdc=true', ...sources, '-o', output])
    if (run) execute(output, 'separate result = 49\n')
  } else for (const source of sources) {
    command([...flags, ...(syntax ? ['--fdevice-syntax-only', '-Xcompiler=-fsyntax-only', '-c'] : ['-E']), source, '-o', join(scratch, syntax ? 'unused.o' : 'separate.ii')])
    if (syntax) await assert.rejects(access(join(scratch, 'unused.o')))
  }
  const version = spawnSync(nvcc, ['--version'], { encoding: 'utf8' }).stdout.match(/release [^,]+/)?.[0] || nvcc
  console.log(`${version}: ${checked} programs and the separate-compilation project ${run ? 'compiled, linked, executed, and output-checked' : compile ? 'compiled and linked; GPU execution not attempted' : syntax ? 'host/device syntax-checked; no object code or executables produced' : 'PREPROCESSED ONLY; this NVCC has no device syntax-only flag, so type checking is deferred to compilation CI'}.`)
} finally { await rm(scratch, { recursive: true, force: true }) }
