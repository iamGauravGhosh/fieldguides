import { projectShadow, sampleShadow, shadeSurface } from './sculpture-lighting.mjs'

const transform = (m, x, y, z, w = 1) => [0, 1, 2].map(i => m[i] * x + m[4 + i] * y + m[8 + i] * z + m[12 + i] * w)
const edge = (a, b, x, y) => (x - a[0]) * (b[1] - a[1]) - (y - a[1]) * (b[0] - a[0])

// Smooth normals and a depth buffer avoid painter-order errors, triangle seams,
// and flat-shaded bands. This path projects the same geometry as WebGL.
export function renderSoftwareFrame(meshes, { width, height, camera, metal, plinth }, scratch = {}) {
  const count = width * height
  if (scratch.pixels?.length !== count * 4) { scratch.pixels = new Uint8ClampedArray(count * 4); scratch.depth = new Float32Array(count) }
  const pixels = scratch.pixels, depth = scratch.depth
  pixels.fill(0); depth.fill(Infinity)
  const shadow = projectShadow(meshes.get('aluminium'), metal)
  const rgb = [0, 0, 0]
  for (const [name, data] of meshes) {
    const isMetal = name === 'aluminium', matrix = isMetal ? metal : plinth
    for (let offset = 0; offset < data.length; offset += 18) {
      const vertices = []
      for (let i = 0; i < 18; i += 6) {
        const index = offset + i
        const world = transform(matrix, data[index], data[index + 1], data[index + 2])
        const normal = transform(matrix, data[index + 3], data[index + 4], data[index + 5], 0)
        const point = transform(camera, ...world)
        vertices.push([(point[0] + 1) * width / 2, (1 - point[1]) * height / 2, point[2], ...world, ...normal])
      }
      const [a, b, c] = vertices, area = edge(a, b, c[0], c[1])
      if (area <= 1e-8) continue
      const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), x1 = Math.min(width - 1, Math.ceil(Math.max(a[0], b[0], c[0])))
      const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), y1 = Math.min(height - 1, Math.ceil(Math.max(a[1], b[1], c[1])))
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const u = edge(b, c, x + .5, y + .5) / area, v = edge(c, a, x + .5, y + .5) / area, w = 1 - u - v
        if (u < 0 || v < 0 || w < 0) continue
        const z = u * a[2] + v * b[2] + w * c[2], index = y * width + x
        if (z >= depth[index]) continue
        depth[index] = z
        const px = u * a[3] + v * b[3] + w * c[3], py = u * a[4] + v * b[4] + w * c[4], pz = u * a[5] + v * b[5] + w * c[5]
        const nx = u * a[6] + v * b[6] + w * c[6], ny = u * a[7] + v * b[7] + w * c[7], nz = u * a[8] + v * b[8] + w * c[8]
        shadeSurface(px, py, pz, nx, ny, nz, isMetal, isMetal ? 0 : sampleShadow(shadow, px, pz), rgb)
        pixels[index * 4] = rgb[0]; pixels[index * 4 + 1] = rgb[1]; pixels[index * 4 + 2] = rgb[2]; pixels[index * 4 + 3] = 255
      }
    }
  }
  return pixels
}

export function createSoftwareRenderer(canvas, meshes) {
  const context = canvas.getContext('2d', { alpha: true })
  if (!context) throw new Error('Canvas rendering is unavailable')
  const scratch = {}
  let frame, width = 0, height = 0
  return {
    mode: 'software', fps: 24,
    draw(state) {
      if (width !== state.width || height !== state.height) { width = state.width; height = state.height; frame = context.createImageData(width, height) }
      frame.data.set(renderSoftwareFrame(meshes, state, scratch))
      context.putImageData(frame, 0, 0)
    },
    dispose() { context.clearRect(0, 0, canvas.width, canvas.height) }
  }
}
