// Generate an editable Wavefront OBJ. No bitmap is used as geometry or texture.
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const out = fileURLToPath(new URL('../docs/public/models/', import.meta.url))
const bundled = fileURLToPath(new URL('../docs/.vitepress/theme/assets/', import.meta.url))
const lines = ['# C Fieldguide — beveled C sculpture', 'mtllib c-sculpture.mtl']
let vertex = 0
const unit = v => { const length = Math.hypot(...v); return v.map(x => x / length) }
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const subtract = (a, b) => a.map((x, i) => x - b[i])
function polygon(points, normals) {
  const normal = normals || points.map(() => unit(cross(subtract(points[1], points[0]), subtract(points[2], points[0]))))
  const first = vertex + 1
  for (let i = 0; i < points.length; i++) {
    lines.push(`v ${points[i].map(x => x.toFixed(6)).join(' ')}`)
    lines.push(`vn ${normal[i].map(x => x.toFixed(6)).join(' ')}`)
    vertex++
  }
  for (let i = 1; i < points.length - 1; i++) lines.push(`f ${first}//${first} ${first + i}//${first + i} ${first + i + 1}//${first + i + 1}`)
}

lines.push('o C', 'usemtl aluminium', 's 1')
const outer = 1.18, inner = .66, depth = .23, bevel = .065
const steps = 112, start = Math.PI / 4, end = Math.PI * 7 / 4
function contour(inset, z) {
  const points = []
  for (const radius of [outer - inset, inner + inset]) {
    const offset = Math.asin(inset / radius)
    for (let i = 0; i <= steps; i++) {
      const t = radius > 1 ? i / steps : 1 - i / steps
      const angle = start + offset + (end - start - 2 * offset) * t
      points.push([radius * Math.cos(angle), radius * Math.sin(angle), z])
    }
  }
  return points
}
const levels = []
for (const front of [false, true]) for (let i = 0; i <= 4; i++) {
  const angle = (front ? i : 4 - i) * Math.PI / 8, sign = front ? 1 : -1
  const radial = Math.cos(angle), normalZ = sign * Math.sin(angle)
  levels.push({ points: contour(bevel * (1 - radial), sign * (depth - bevel + bevel * Math.sin(angle))), radial, normalZ })
}
function edgeNormal(segment, point, level) {
  let x, y
  if (segment < steps) { const length = Math.hypot(point[0], point[1]); x = point[0] / length; y = point[1] / length }
  else if (segment === steps) { x = -Math.sin(end); y = Math.cos(end) }
  else if (segment < steps * 2 + 1) { const length = Math.hypot(point[0], point[1]); x = -point[0] / length; y = -point[1] / length }
  else { x = Math.sin(start); y = -Math.cos(start) }
  return [x * level.radial, y * level.radial, level.normalZ]
}
for (let layer = 0; layer < levels.length - 1; layer++) {
  const low = levels[layer], high = levels[layer + 1]
  for (let i = 0; i < low.points.length; i++) {
    const next = (i + 1) % low.points.length
    const points = [low.points[i], low.points[next], high.points[next], high.points[i]]
    polygon(points, [edgeNormal(i, points[0], low), edgeNormal(i, points[1], low), edgeNormal(i, points[2], high), edgeNormal(i, points[3], high)])
  }
}
for (const [level, front] of [[levels[0], false], [levels.at(-1), true]]) for (let i = 0; i < steps; i++) {
  const opposite = level.points.length - 1 - i
  const points = [level.points[i], level.points[i + 1], level.points[opposite - 1], level.points[opposite]]
  polygon(front ? points : points.reverse(), points.map(() => [0, 0, front ? 1 : -1]))
}

lines.push('o Plinth', 'usemtl graphite', 's off')
const ring = (half, y) => {
  const cut = .045
  const front = half * .68
  return [[-half + cut, y, -front], [half - cut, y, -front], [half, y, -front + cut], [half, y, front - cut], [half - cut, y, front], [-half + cut, y, front], [-half, y, front - cut], [-half, y, -front + cut]]
}
const rings = [ring(1.28, -1.31), ring(1.30, -1.33), ring(1.30, -1.40), ring(1.28, -1.42)]
polygon([...rings[0]].reverse())
polygon(rings.at(-1))
for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < 8; j++) {
  const k = (j + 1) % 8
  polygon([rings[i][j], rings[i][k], rings[i + 1][k], rings[i + 1][j]])
}
await mkdir(out, { recursive: true })
await mkdir(bundled, { recursive: true })
await writeFile(`${out}c-sculpture.obj`, `${lines.join('\n')}\n`)
await writeFile(`${bundled}c-sculpture.obj`, `${lines.join('\n')}\n`)
await writeFile(`${out}c-sculpture.mtl`, '# C Fieldguide materials\nnewmtl aluminium\nKa 0.15 0.16 0.19\nKd 0.68 0.70 0.76\nKs 0.95 0.95 1.0\nNs 180\n\nnewmtl graphite\nKa 0.04 0.04 0.05\nKd 0.18 0.18 0.22\nKs 0.3 0.3 0.35\nNs 48\n')
console.log(`Created C sculpture OBJ (${vertex} vertices).`)
