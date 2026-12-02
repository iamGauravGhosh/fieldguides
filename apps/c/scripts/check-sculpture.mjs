import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createSculpture, parseObj, modelMatrix, cameraMatrix } from '../docs/.vitepress/theme/sculpture.mjs'
import { groundedMatrix, projectShadow, groundHeight } from '../docs/.vitepress/theme/sculpture-lighting.mjs'
import { renderSoftwareFrame } from '../docs/.vitepress/theme/sculpture-software.mjs'

const modelSource = await readFile(new URL('../docs/.vitepress/theme/assets/c-sculpture.obj', import.meta.url), 'utf8')
assert.equal(modelSource, await readFile(new URL('../docs/public/models/c-sculpture.obj', import.meta.url), 'utf8'), 'Bundled and downloadable models differ')
const meshes = parseObj(modelSource)
for (const [name, data] of meshes) {
  assert.equal(data.length % 18, 0, `${name}: incomplete triangle`)
  assert.ok(data.every(Number.isFinite))
  for (let i = 0; i < data.length; i += 6) assert.ok(Math.abs(Math.hypot(...data.subarray(i + 3, i + 6)) - 1) < 1e-5, 'Non-unit surface normal')
  for (let i = 0; i < data.length; i += 18) {
    const a = [0, 1, 2].map(k => data[i + 6 + k] - data[i + k])
    const b = [0, 1, 2].map(k => data[i + 12 + k] - data[i + k])
    const cross = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
    assert.ok(Math.hypot(...cross) > 1e-7, 'Degenerate model triangle')
    assert.ok(cross.reduce((sum, value, k) => sum + value * data[i + k + 3], 0) > 0, 'Inverted OBJ face winding')
  }
}
const metal = meshes.get('aluminium')
const zs = [...metal].filter((_, i) => i % 6 === 2)
assert.ok(Math.max(...zs) - Math.min(...zs) > .4, 'C must have real depth')
assert.throws(() => parseObj('v NaN 0 0\nf 1//1 1//1 1//1'), /Invalid/)
assert.throws(() => createSculpture({ getContext: () => null }, meshes, () => {}), /WebGL/)

const transform = (m, v) => [0, 1, 2].map(i => m[i] * v[0] + m[4 + i] * v[1] + m[8 + i] * v[2] + m[12 + i])
for (const yaw of [-Math.PI, -.5, 0, .5, Math.PI]) for (const pitch of [-.6, 0, .6]) {
  const m = groundedMatrix(metal, modelMatrix, yaw, pitch), camera = cameraMatrix()
  let bottom = Infinity
  for (let i = 0; i < metal.length; i += 6) {
    const world = transform(m, metal.subarray(i, i + 3))
    bottom = Math.min(bottom, world[1])
    const point = transform(camera, world)
    assert.ok(point.every(value => Math.abs(value) < 1), 'Rotated C leaves camera bounds')
  }
  assert.ok(Math.abs(bottom - groundHeight - .012) < 1e-6, 'Rotated C must stay on the plinth')
}
const defaultModel = groundedMatrix(metal, modelMatrix, -.13, 0)
assert.notDeepEqual(projectShadow(metal, defaultModel), projectShadow(metal, groundedMatrix(metal, modelMatrix, .8, .3)), 'Projected shadow must follow the model')
const testFrame = { width: 160, height: 160, camera: cameraMatrix(), metal: defaultModel, plinth: modelMatrix(-.16) }
const originalPixels = renderSoftwareFrame(meshes, testFrame)
const reversed = new Map([...meshes].map(([name, data]) => {
  const ordered = new Float32Array(data.length)
  for (let i = 0; i < data.length; i += 18) ordered.set(data.subarray(i, i + 18), data.length - i - 18)
  return [name, ordered]
}))
const reversedPixels = renderSoftwareFrame(reversed, testFrame)
assert.ok(originalPixels.every((value, i) => Math.abs(value - reversedPixels[i]) <= 1), 'Triangle order changes the rendered surface')

// Exercise lifecycle/input scheduling with a controlled WebGL boundary. Actual
// shader validation and a browser/GPU review are separate from this simulation.
class Target {
  listeners = new Map()
  addEventListener(name, callback) { if (!this.listeners.has(name)) this.listeners.set(name, new Set()); this.listeners.get(name).add(callback) }
  removeEventListener(name, callback) { this.listeners.get(name)?.delete(callback) }
  emit(name, props = {}) { for (const callback of this.listeners.get(name) || []) callback({ preventDefault() {}, ...props }) }
}
const resources = new Set(), frames = new Map(), observers = [], matrices = []
let sequence = 0
const context = new Proxy({
  createShader: () => { const resource = {}; resources.add(resource); return resource },
  createProgram: () => { const resource = {}; resources.add(resource); return resource },
  createBuffer: () => { const resource = {}; resources.add(resource); return resource },
  createTexture: () => { const resource = {}; resources.add(resource); return resource },
  deleteShader: resource => resources.delete(resource),
  deleteProgram: resource => resources.delete(resource),
  deleteBuffer: resource => resources.delete(resource),
  deleteTexture: resource => resources.delete(resource),
  getShaderParameter: () => true, getProgramParameter: () => true,
  getAttribLocation: (_, name) => name === 'aPosition' ? 0 : 1,
  getUniformLocation: (_, name) => name,
  uniformMatrix4fv: (name, _, matrix) => { if (name === 'uModel') matrices.push([...matrix]) },
  isContextLost: () => false
}, { get: (target, name) => name in target ? target[name] : name.toUpperCase() === name ? name : () => {} })
const canvas = Object.assign(new Target(), { getContext: () => context, getBoundingClientRect: () => ({ width: 500, height: 500 }), dataset: {}, setPointerCapture() {} })
const preference = Object.assign(new Target(), { matches: false })
const windowStub = Object.assign(new Target(), { devicePixelRatio: 1, matchMedia: () => preference })
const documentStub = Object.assign(new Target(), { hidden: false })
class Observer {
  constructor(callback) { this.callback = callback; this.disconnected = false; observers.push(this) }
  observe() {}
  disconnect() { this.disconnected = true }
}
const replacements = {
  window: windowStub, document: documentStub, IntersectionObserver: Observer, ResizeObserver: Observer,
  requestAnimationFrame: callback => { const id = ++sequence; frames.set(id, callback); return id },
  cancelAnimationFrame: id => frames.delete(id)
}
const saved = Object.fromEntries(Object.keys(replacements).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]))
try {
  for (const [key, value] of Object.entries(replacements)) Object.defineProperty(globalThis, key, { configurable: true, value })
  let failure = false
  const scene = createSculpture(canvas, meshes, () => { failure = true })
  assert.equal(frames.size, 1, 'Expected one animation loop')
  scene.setPaused(true)
  assert.equal(frames.size, 0, 'Pause must stop animation work')
  const before = matrices.at(-1)
  canvas.emit('keydown', { key: 'ArrowRight' })
  assert.notDeepEqual(matrices.at(-1), before, 'Keyboard must rotate the model while paused')
  canvas.emit('pointerdown', { button: 0, pointerId: 1, clientX: 10, clientY: 10 })
  const beforeDrag = matrices.at(-1)
  canvas.emit('pointermove', { pointerId: 1, clientX: 50, clientY: 20 })
  assert.notDeepEqual(matrices.at(-1), beforeDrag, 'Dragging must rotate real geometry')
  canvas.emit('pointerup')
  scene.setPaused(false)
  assert.equal(frames.size, 1)
  preference.emit('change', { matches: true })
  assert.equal(frames.size, 0, 'Reduced motion must stop idle animation')
  preference.emit('change', { matches: false })
  observers[0].callback([{ isIntersecting: false }])
  assert.equal(frames.size, 0, 'Offscreen canvas must stop animation work')
  observers[0].callback([{ isIntersecting: true }])
  assert.equal(frames.size, 1)
  documentStub.hidden = true
  documentStub.emit('visibilitychange')
  assert.equal(frames.size, 0, 'Hidden tab must stop animation work')
  canvas.emit('webglcontextlost')
  assert.equal(failure, true, 'Lost GPU context must restore fallback')
  scene.dispose()
  assert.equal(resources.size, 0, 'GPU resources leaked')
  assert.equal(frames.size, 0, 'Animation frame leaked')
  assert.ok(observers.every(observer => observer.disconnected))
  for (const target of [canvas, preference, documentStub]) assert.ok([...target.listeners.values()].every(set => set.size === 0), 'Event listeners leaked')

  // A browser can support Canvas 2D while denying WebGL. Check actual projected
  // triangle paths through that fallback, including touch-pointer rotation.
  documentStub.hidden = false
  let framePixels
  const softwareContext = {
    clearRect() { framePixels = undefined },
    createImageData(width, height) { return { data: new Uint8ClampedArray(width * height * 4) } },
    putImageData(image) { framePixels = image.data }
  }
  const softwareCanvas = Object.assign(new Target(), {
    getContext: kind => kind === '2d' ? softwareContext : null,
    getBoundingClientRect: () => ({ width: 320, height: 320 }), dataset: {}, setPointerCapture() {}
  })
  const software = createSculpture({ getContext: () => null }, meshes, () => assert.fail('Software scene unexpectedly failed'), { fallbackCanvas: softwareCanvas })
  assert.equal(software.mode, 'software')
  assert.match(software.fallbackReason.message, /WebGL/)
  software.setPaused(true)
  assert.equal(frames.size, 0)
  assert.ok(framePixels.filter((value, i) => i % 4 === 3 && value === 255).length > 500, 'Software fallback did not draw the model geometry')
  const beforeTouch = framePixels.slice()
  softwareCanvas.emit('pointerdown', { button: 0, pointerType: 'touch', pointerId: 2, clientX: 40, clientY: 50 })
  softwareCanvas.emit('pointermove', { pointerType: 'touch', pointerId: 2, clientX: 100, clientY: 60 })
  assert.notDeepEqual(framePixels, beforeTouch, 'Touch pointer did not rotate the 3D triangles')
  softwareCanvas.emit('pointercancel')
  assert.equal(softwareCanvas.dataset.dragging, undefined)
  software.setPaused(false)
  assert.equal(frames.size, 1)
  preference.emit('change', { matches: true })
  assert.equal(frames.size, 0, 'Reduced motion must also stop the software renderer')
  software.dispose()
  assert.ok([...softwareCanvas.listeners.values()].every(set => set.size === 0))
  assert.equal(frames.size, 0)

  // Shader rejection must release partially allocated GL resources and recover
  // to geometry rendering instead of leaving the static fallback indefinitely.
  context.getShaderParameter = () => false
  const rejected = createSculpture(canvas, meshes, () => {}, { fallbackCanvas: softwareCanvas })
  assert.equal(rejected.mode, 'software')
  assert.equal(resources.size, 0, 'Shader failure leaked GL resources')
  rejected.dispose()
} finally {
  for (const [key, descriptor] of Object.entries(saved)) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor)
    else delete globalThis[key]
  }
}
console.log('3D checks passed: OBJ geometry/depth, camera bounds, WebGL/software paths, mouse/touch/keyboard input, pause, reduced motion, visibility, shader-failure fallback, and cleanup (controlled graphics boundaries).')
