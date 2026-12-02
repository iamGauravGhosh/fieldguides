// Shared lighting and projected shadow for both rendering backends.
export const groundHeight = -1.31
export const light = [-.45, .82, .35]
export const shadowExtent = 1.9
export const shadowSize = 128
const fill = [.857493, .257248, .445896]
const view = [3.2, 2.25, 6.5].map(value => value / Math.hypot(3.2, 2.25, 6.5))
const inverse = value => 1 / Math.sqrt(value)

export function groundedMatrix(mesh, makeMatrix, yaw, pitch) {
  const matrix = makeMatrix(yaw, pitch)
  let bottom = Infinity
  for (let i = 0; i < mesh.length; i += 6) bottom = Math.min(bottom, matrix[1] * mesh[i] + matrix[5] * mesh[i + 1] + matrix[9] * mesh[i + 2])
  matrix[13] = groundHeight + .012 - bottom
  return matrix
}

export function shadeSurface(x, y, z, nx, ny, nz, metal, shadow, output) {
  const ni = inverse(nx * nx + ny * ny + nz * nz)
  nx *= ni; ny *= ni; nz *= ni
  let lx = -3 - x, ly = 4 - y, lz = 5 - z
  const li = inverse(lx * lx + ly * ly + lz * lz)
  lx *= li; ly *= li; lz *= li
  const diffuse = Math.max(nx * lx + ny * ly + nz * lz, 0)
  const fillAmount = Math.max(nx * fill[0] + ny * fill[1] + nz * fill[2], 0)
  let hx = lx + view[0], hy = ly + view[1], hz = lz + view[2]
  const hi = inverse(hx * hx + hy * hy + hz * hz)
  hx *= hi; hy *= hi; hz *= hi
  const highlight = Math.max(nx * hx + ny * hy + nz * hz, 0) ** (metal ? 22 : 10)
  const rim = (1 - Math.max(nx * view[0] + ny * view[1] + nz * view[2], 0)) ** 4
  const facing = nx * view[0] + ny * view[1] + nz * view[2]
  const rx = 2 * facing * nx - view[0], ry = 2 * facing * ny - view[1], rz = 2 * facing * nz - view[2]
  let card = 0, fillCard = 0
  if (rz > .05) {
    const distance = Math.max(0, (4 - z) / rz)
    const u = (x + rx * distance + 4) / 1.5, v = (y + ry * distance + .5) / 2.6
    card = Math.exp(-(u ** 4 + v ** 4))
    const fu = (x + rx * distance - 3) / 3.8, fv = (y + ry * distance + .5) / 4
    fillCard = Math.exp(-(fu ** 4 + fv ** 4))
  }
  const ceiling = Math.max(0, Math.min(1, (ry - .1) / .8))
  const illumination = metal ? .32 + diffuse * .6 + fillAmount * .13 : .4 + diffuse * .55 + fillAmount * .12
  const occlusion = metal || ny < .8 ? 1 : 1 - shadow * .44
  for (let channel = 0; channel < 3; channel++) {
    const base = metal ? [.11, .12, .145][channel] : [.038, .039, .048][channel]
    const specular = highlight * (metal ? [.08, .085, .1][channel] : .018)
    const edge = rim * (metal ? [.025, .02, .045][channel] : .003)
    const environment = metal ? card * [.55, .58, .64][channel] + fillCard * [.18, .19, .21][channel] + ceiling * [.15, .16, .18][channel] : 0
    const linear = (base * illumination + specular + edge + environment) * occlusion
    output[channel] = Math.round(255 * Math.min(1, Math.max(0, linear)) ** (1 / 2.2))
  }
}

function blur(source, size, radius, horizontal) {
  const output = new Float32Array(source.length)
  for (let row = 0; row < size; row++) {
    let sum = 0
    const at = column => horizontal ? row * size + Math.max(0, Math.min(size - 1, column)) : Math.max(0, Math.min(size - 1, column)) * size + row
    for (let column = -radius; column <= radius; column++) sum += source[at(column)]
    for (let column = 0; column < size; column++) {
      output[horizontal ? row * size + column : column * size + row] = sum / (radius * 2 + 1)
      sum += source[at(column + radius + 1)] - source[at(column - radius)]
    }
  }
  return output
}
const edge = (a, b, x, y) => (x - a[0]) * (b[1] - a[1]) - (y - a[1]) * (b[0] - a[0])
export function projectShadow(mesh, matrix, size = shadowSize) {
  let mask = new Float32Array(size * size)
  const project = offset => {
    const x = mesh[offset], y = mesh[offset + 1], z = mesh[offset + 2]
    const worldX = matrix[0] * x + matrix[4] * y + matrix[8] * z + matrix[12]
    const worldY = matrix[1] * x + matrix[5] * y + matrix[9] * z + matrix[13]
    const worldZ = matrix[2] * x + matrix[6] * y + matrix[10] * z + matrix[14]
    const distance = (worldY - groundHeight) / light[1]
    return [((worldX - light[0] * distance) / shadowExtent + 1) * size / 2, ((worldZ - light[2] * distance) / shadowExtent + 1) * size / 2]
  }
  for (let i = 0; i < mesh.length; i += 18) {
    const a = project(i), b = project(i + 6), c = project(i + 12), area = edge(a, b, c[0], c[1])
    if (Math.abs(area) < 1e-8) continue
    const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), x1 = Math.min(size - 1, Math.ceil(Math.max(a[0], b[0], c[0])))
    const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), y1 = Math.min(size - 1, Math.ceil(Math.max(a[1], b[1], c[1])))
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const u = edge(b, c, x + .5, y + .5) / area, v = edge(c, a, x + .5, y + .5) / area
      if (u >= 0 && v >= 0 && u + v <= 1) mask[y * size + x] = 1
    }
  }
  for (let pass = 0; pass < 3; pass++) mask = blur(blur(mask, size, 1, true), size, 1, false)
  return Uint8Array.from(mask, value => Math.round(value * 255))
}

export function sampleShadow(mask, x, z, size = shadowSize) {
  const u = (x / shadowExtent + 1) * size / 2 - .5, v = (z / shadowExtent + 1) * size / 2 - .5
  if (u < 0 || v < 0 || u >= size - 1 || v >= size - 1) return 0
  const x0 = Math.floor(u), y0 = Math.floor(v), dx = u - x0, dy = v - y0
  const a = mask[y0 * size + x0] * (1 - dx) + mask[y0 * size + x0 + 1] * dx
  const b = mask[(y0 + 1) * size + x0] * (1 - dx) + mask[(y0 + 1) * size + x0 + 1] * dx
  return (a * (1 - dy) + b * dy) / 255
}
