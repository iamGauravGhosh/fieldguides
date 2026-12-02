// Small WebGL renderer for the locally hosted OBJ. Safe to import during SSR.
import { createSoftwareRenderer } from './sculpture-software.mjs'
import { groundedMatrix, projectShadow, shadowSize, shadowExtent } from './sculpture-lighting.mjs'
export function parseObj(source) {
  const positions = [], normals = [], groups = new Map()
  let material = 'aluminium'
  for (const line of source.split('\n')) {
    const [kind, ...parts] = line.trim().split(/\s+/)
    if (kind === 'v') positions.push(parts.map(Number))
    else if (kind === 'vn') normals.push(parts.map(Number))
    else if (kind === 'usemtl') material = parts[0]
    else if (kind === 'f') {
      if (!groups.has(material)) groups.set(material, [])
      const vertices = parts.map(part => {
        const [position, , normal] = part.split('/').map(Number)
        const p = positions[position - 1], n = normals[normal - 1]
        if (!p || !n || ![...p, ...n].every(Number.isFinite)) throw new Error('Invalid sculpture OBJ vertex')
        return [...p, ...n]
      })
      for (let i = 1; i < vertices.length - 1; i++) groups.get(material).push(...vertices[0], ...vertices[i], ...vertices[i + 1])
    }
  }
  if (!groups.get('aluminium')?.length || !groups.get('graphite')?.length) throw new Error('Incomplete sculpture OBJ')
  return new Map([...groups].map(([name, values]) => [name, new Float32Array(values)]))
}
const normalize = v => { const length = Math.hypot(...v); return v.map(x => x / length) }
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0)
export function modelMatrix(yaw = 0, pitch = 0, lift = 0) {
  const c = Math.cos(yaw), s = Math.sin(yaw), x = Math.cos(pitch), y = Math.sin(pitch)
  return new Float32Array([c, 0, -s, 0, s * y, x, c * y, 0, s * x, -y, c * x, 0, 0, lift, 0, 1])
}
export function cameraMatrix(aspect = 1) {
  const eye = [3.2, 2.1, 6.5], target = [0, -.15, 0]
  const z = normalize(eye.map((v, i) => v - target[i]))
  const x = normalize(cross([0, 1, 0], z)), y = cross(z, x)
  const height = aspect < 1 ? 4.15 / aspect : 4.15, width = height * aspect
  const scale = [2 / width, 2 / height, -2 / 20]
  return new Float32Array([
    x[0] * scale[0], y[0] * scale[1], z[0] * scale[2], 0,
    x[1] * scale[0], y[1] * scale[1], z[1] * scale[2], 0,
    x[2] * scale[0], y[2] * scale[1], z[2] * scale[2], 0,
    -dot(x, eye) * scale[0], -dot(y, eye) * scale[1], -dot(z, eye) * scale[2] - 1, 1
  ])
}
const vertexSource = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform mat4 uModel;
uniform mat4 uCamera;
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec4 world = uModel * vec4(aPosition, 1.0);
  vWorld = world.xyz;
  vNormal = mat3(uModel) * aNormal;
  gl_Position = uCamera * world;
}`
const fragmentSource = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float uMaterial;
uniform sampler2D uShadowMap;
varying vec3 vWorld;
varying vec3 vNormal;
void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vec3(3.2, 2.25, 6.5));
  vec3 L = normalize(vec3(-3.0, 4.0, 5.0) - vWorld);
  float key = max(dot(N, L), 0.0);
  float fill = max(dot(N, vec3(0.857493, 0.257248, 0.445896)), 0.0);
  float facing = clamp(dot(N, V), 0.0, 1.0);
  float rim = pow(1.0 - facing, 4.0);
  float shine = max(dot(N, normalize(L + V)), 0.0);
  vec3 color;
  if (uMaterial < 0.5) {
    vec3 R = reflect(-V, N);
    float card = 0.0;
    float fillCard = 0.0;
    if (R.z > 0.05) {
      float distance = max(0.0, (4.0 - vWorld.z) / R.z);
      vec2 p = (vWorld.xy + R.xy * distance + vec2(4.0, 0.5)) / vec2(1.5, 2.6);
      card = exp(-dot(p * p, p * p));
      vec2 q = (vWorld.xy + R.xy * distance + vec2(-3.0, 0.5)) / vec2(3.8, 4.0);
      fillCard = exp(-dot(q * q, q * q));
    }
    float ceiling = clamp((R.y - 0.1) / 0.8, 0.0, 1.0);
    color = vec3(0.11, 0.12, 0.145) * (0.32 + key * 0.6 + fill * 0.13);
    color += vec3(0.08, 0.085, 0.1) * pow(shine, 22.0);
    color += vec3(0.55, 0.58, 0.64) * card + vec3(0.18, 0.19, 0.21) * fillCard + vec3(0.15, 0.16, 0.18) * ceiling;
    color += vec3(0.025, 0.02, 0.045) * rim;
  } else {
    color = vec3(0.038, 0.039, 0.048) * (0.4 + key * 0.55 + fill * 0.12);
    color += vec3(0.018) * pow(shine, 10.0) + vec3(0.003) * rim;
    float shadow = texture2D(uShadowMap, (vWorld.xz / ${shadowExtent} + 1.0) * 0.5).r;
    if (N.y > 0.8) color *= 1.0 - shadow * 0.44;
  }
  gl_FragColor = vec4(pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
}`
export const sculptureShaders = { vertex: vertexSource, fragment: fragmentSource }

function createWebGLRenderer(canvas, meshes) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!gl) throw new Error('WebGL is unavailable')
  const shaders = [], buffers = [], textures = []
  let program, disposed = false
  const release = () => {
    if (disposed) return
    disposed = true
    for (const buffer of buffers) gl.deleteBuffer(buffer)
    for (const shader of shaders) gl.deleteShader(shader)
    for (const texture of textures) gl.deleteTexture(texture)
    if (program) gl.deleteProgram(program)
  }
  try {
    function shader(type, source) {
      const shader = gl.createShader(type)
      shaders.push(shader)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || 'Sculpture shader failed')
      return shader
    }
    program = gl.createProgram()
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertexSource))
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragmentSource))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Sculpture program failed')
    gl.useProgram(program)
    const positions = gl.getAttribLocation(program, 'aPosition'), normals = gl.getAttribLocation(program, 'aNormal')
    const camera = gl.getUniformLocation(program, 'uCamera'), model = gl.getUniformLocation(program, 'uModel'), material = gl.getUniformLocation(program, 'uMaterial')
    const shadowSampler = gl.getUniformLocation(program, 'uShadowMap')
    const shadowTexture = gl.createTexture()
    textures.push(shadowTexture)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, shadowTexture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.uniform1i(shadowSampler, 0)
    const upload = data => {
      const buffer = gl.createBuffer()
      buffers.push(buffer)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
      return { buffer, count: data.length / 6 }
    }
    const metal = upload(meshes.get('aluminium')), plinth = upload(meshes.get('graphite'))
    gl.enableVertexAttribArray(positions)
    gl.enableVertexAttribArray(normals)
    gl.enable(gl.DEPTH_TEST)
    gl.clearColor(0, 0, 0, 0)
    function drawMesh(mesh, matrix, kind) {
      gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buffer)
      gl.vertexAttribPointer(positions, 3, gl.FLOAT, false, 24, 0)
      gl.vertexAttribPointer(normals, 3, gl.FLOAT, false, 24, 12)
      gl.uniformMatrix4fv(model, false, matrix)
      gl.uniform1f(material, kind)
      gl.drawArrays(gl.TRIANGLES, 0, mesh.count)
    }
    function draw({ width, height, camera: view, metal: metalMatrix, plinth: plinthMatrix }) {
      if (disposed || gl.isContextLost()) return
      gl.viewport(0, 0, width, height)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniformMatrix4fv(camera, false, view)
      gl.bindTexture(gl.TEXTURE_2D, shadowTexture)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, shadowSize, shadowSize, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, projectShadow(meshes.get('aluminium'), metalMatrix))
      drawMesh(plinth, plinthMatrix, 1)
      drawMesh(metal, metalMatrix, 0)
    }
    return { mode: 'webgl', fps: 60, draw, dispose: release }
  } catch (error) { release(); throw error }
}

export function createSculpture(primaryCanvas, meshes, onFailure, { fallbackCanvas, softwareOnly = false } = {}) {
  let renderer, canvas = primaryCanvas, fallbackReason
  if (!softwareOnly) {
    try { renderer = createWebGLRenderer(primaryCanvas, meshes) }
    catch (error) { fallbackReason = error }
  }
  if (!renderer) {
    if (!fallbackCanvas) throw fallbackReason || new Error('Software canvas is unavailable')
    canvas = fallbackCanvas
    renderer = createSoftwareRenderer(canvas, meshes)
  }
  let disposed = false, frame = 0, inViewport = true, paused = false, reduced = false
  let yaw = -.13, pitch = 0, pointer = null, idle = 0, previous = 0, lastDraw = 0
  let observer, resizeObserver
  const events = []
  const listen = (target, name, handler, options) => { target.addEventListener(name, handler, options); events.push(() => target.removeEventListener(name, handler, options)) }
  const release = () => {
    if (disposed) return
    disposed = true
    cancelAnimationFrame(frame)
    observer?.disconnect()
    resizeObserver?.disconnect()
    for (const off of events) off()
    renderer.dispose()
  }
  try {
    function draw() {
      if (disposed) return
      const rect = canvas.getBoundingClientRect(), ratio = Math.min(window.devicePixelRatio || 1, renderer.mode === 'webgl' ? 2 : 1.5, renderer.mode === 'webgl' ? Infinity : 600 / Math.max(1, rect.width, rect.height))
      const width = Math.max(1, Math.round(rect.width * ratio)), height = Math.max(1, Math.round(rect.height * ratio))
      if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height }
      renderer.draw({ width, height, camera: cameraMatrix(width / height), plinth: modelMatrix(-.16), metal: groundedMatrix(meshes.get('aluminium'), modelMatrix, yaw + Math.sin(idle * .3) * .12, pitch + Math.sin(idle * .2) * .015) })
    }
    function tick(time) {
      frame = 0
      if (disposed || !inViewport || document.hidden || paused || reduced) return
      if (previous && !pointer) idle += Math.min((time - previous) / 1000, .05)
      previous = time
      if (time - lastDraw >= 1000 / renderer.fps) { draw(); lastDraw = time }
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      if (disposed) return
      cancelAnimationFrame(frame)
      frame = 0
      previous = 0
      draw()
      if (inViewport && !document.hidden && !paused && !reduced) frame = requestAnimationFrame(tick)
    }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced = preference.matches
    listen(preference, 'change', event => { reduced = event.matches; sync() })
    listen(document, 'visibilitychange', sync)
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => { inViewport = entry.isIntersecting; sync() })
      observer.observe(canvas)
    }
    if (typeof ResizeObserver !== 'undefined') { resizeObserver = new ResizeObserver(sync); resizeObserver.observe(canvas) }
    else listen(window, 'resize', sync)
    listen(canvas, 'pointerdown', event => {
      if (event.button !== 0 || pointer) return
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY }
      canvas.setPointerCapture(event.pointerId)
      canvas.dataset.dragging = 'true'
    })
    listen(canvas, 'pointermove', event => {
      if (!pointer || pointer.id !== event.pointerId) return
      yaw += (event.clientX - pointer.x) * .008
      pitch = Math.max(-.6, Math.min(.6, pitch + (event.clientY - pointer.y) * .006))
      pointer.x = event.clientX; pointer.y = event.clientY
      draw()
    })
    const endDrag = () => { pointer = null; delete canvas.dataset.dragging; sync() }
    listen(canvas, 'pointerup', endDrag)
    listen(canvas, 'pointercancel', endDrag)
    listen(canvas, 'lostpointercapture', endDrag)
    listen(canvas, 'keydown', event => {
      const changes = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, -.08], ArrowDown: [0, .08] }
      if (changes[event.key]) { event.preventDefault(); yaw += changes[event.key][0]; pitch = Math.max(-.6, Math.min(.6, pitch + changes[event.key][1])); draw() }
      else if (event.key === 'Home') { event.preventDefault(); yaw = -.13; pitch = 0; idle = 0; sync() }
    })
    if (renderer.mode === 'webgl') listen(canvas, 'webglcontextlost', event => { event.preventDefault(); release(); onFailure(new Error('WebGL context was lost')) })
    sync()
    return { mode: renderer.mode, fallbackReason, setPaused(value) { paused = value; sync() }, dispose: release }
  } catch (error) { release(); throw error }
}
