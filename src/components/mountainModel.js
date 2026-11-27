import * as T from 'three'
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js'

const vector = (x, y, z) => new T.Vector3(x, y, z)
const trailColors = [0x12df81, 0x198eff, 0xffc51e]
const extent = 10,
  cells = 224
const noise = new ImprovedNoise()
const clamp = T.MathUtils.clamp

// A sampled elevation field drives the mesh, texture, lift and routes alike.
function alpineField(index) {
  const size = cells + 1,
    step = (2 * extent) / cells,
    heights = new Float32Array(size * size)
  const scale = [1, 0.87, 0.63, 0.47][index],
    seed = 9 + index * 3.72
  function summit(x, z, cx, cz, h, along, across, angle) {
    const dx = x - cx,
      dz = z - cz,
      u = dx * Math.cos(angle) + dz * Math.sin(angle),
      v = dz * Math.cos(angle) - dx * Math.sin(angle)
    return Math.max(0, h - Math.abs(u) * along - Math.abs(v) * across)
  }
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      const x = i * step - extent,
        z = j * step - extent
      const broad = noise.noise(x * 0.52, z * 0.52, seed)
      const wx = x + 0.3 * broad,
        wz = z + 0.32 * noise.noise(x * 0.44, z * 0.44, seed + 3)
      const crest = Math.max(
        summit(wx, wz, 1.52, -1.65, 3.15, 0.6, 1.26, -0.86 + index * 0.1),
        summit(wx, wz, -2.64, -2.92, 2.64, 0.62, 1.19, 0.98),
        summit(wx, wz, 3.9, 0.35, 2.17, 0.64, 1.16, -0.7),
        summit(wx, wz, -4.7, 1.34, 1.68, 0.52, 1.08, -0.92),
        summit(wx, wz, 1.5, -6.2, 3.12, 0.56, 1.42, 0.52),
      )
      const gully = Math.abs(noise.noise(wx * 1.08, wz * 1.08, seed + 0.74))
      const detail =
        0.3 * (0.5 - gully) +
        0.12 * (0.35 - Math.abs(noise.noise(x * 2.9, z * 2.9, seed + 7))) +
        0.043 * noise.noise(x * 7, z * 7, seed)
      heights[j * size + i] =
        -0.87 +
        scale *
          (crest +
            detail * (0.5 + crest * 0.67) +
            0.25 * broad +
            0.2 * (1 - Math.tanh(z * 0.56)))
    }
  function height(x, z) {
    const u = clamp((x + extent) / step, 0, cells - 0.001),
      v = clamp((z + extent) / step, 0, cells - 0.001)
    const col = Math.floor(u),
      row = Math.floor(v),
      a = row * size + col,
      fx = u - col,
      fy = v - row
    return T.MathUtils.lerp(
      T.MathUtils.lerp(heights[a], heights[a + 1], fx),
      T.MathUtils.lerp(heights[a + size], heights[a + size + 1], fx),
      fy,
    )
  }
  return { heights, height, scale, step, seed }
}

function satelliteTexture(field) {
  const canvas = document.createElement('canvas'),
    res = 896
  canvas.width = canvas.height = res
  const ctx = canvas.getContext('2d'),
    pixels = ctx.createImageData(res, res),
    data = pixels.data
  const { height, seed, step, scale } = field
  for (let j = 0; j < res; j++)
    for (let i = 0; i < res; i++) {
      const x = (((i + 0.5) / res) * 2 - 1) * extent,
        z = (((j + 0.5) / res) * 2 - 1) * extent
      const y = height(x, z),
        west = height(x - step, z),
        east = height(x + step, z),
        north = height(x, z - step),
        south = height(x, z + step)
      const dx = (east - west) / (2 * step),
        dz = (south - north) / (2 * step),
        slope = Math.hypot(dx, dz)
      const curvature = (west + east + north + south - 4 * y) / step
      const seam = noise.noise(x * 3.9, z * 3.9, seed + 6),
        grain = noise.noise(x * 24, z * 24, seed + 4)
      const strata = Math.sin(35 * (y + 0.27 * x - 0.13 * z) + seam * 5)
      const catchment =
        0.76 -
        slope / scale +
        0.88 * Math.max(0, curvature) +
        0.25 * seam +
        0.16 * dz +
        0.07 * grain
      const ridgeSnow =
        clamp((y + 1) / scale - 2.1, 0, 1) * clamp(-curvature * 2.4, 0, 1)
      const snow = Math.max(
        ridgeSnow,
        T.MathUtils.smoothstep(catchment, -0.15, 0.36),
      )
      const shade = clamp(
        0.87 - 0.18 * dx + 0.1 * dz - 0.15 * Math.max(0, curvature),
        0.44,
        1.14,
      )
      const stone = 57 + 18 * seam + 9 * grain + 10 * strata
      const ice = 196 + 16 * seam + 8 * grain
      const interval = 0.18 * scale,
        f = (y + 1.7) / interval
      const contour = Math.min(1, Math.abs(f - Math.round(f)) / 0.075)
      const dim = shade * (0.86 + 0.14 * contour)
      const k = (j * res + i) * 4
      data[k] = (stone * (1 - snow) + ice * snow) * dim
      data[k + 1] = ((stone + 4) * (1 - snow) + (ice + 10) * snow) * dim
      data[k + 2] = ((stone + 7) * (1 - snow) + (ice + 18) * snow) * dim
      data[k + 3] = 255
    }
  ctx.putImageData(pixels, 0, 0)
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function addTerrain(group, field) {
  const geometry = new T.PlaneGeometry(extent * 2, extent * 2, cells, cells)
  geometry.rotateX(-Math.PI / 2)
  const positions = geometry.attributes.position
  for (let i = 0; i < positions.count; i++) positions.setY(i, field.heights[i])
  geometry.computeVertexNormals()
  group.add(
    new T.Mesh(
      geometry,
      new T.MeshStandardMaterial({
        map: satelliteTexture(field),
        roughness: 1,
      }),
    ),
  )
}

function addLift(group, field, from, to) {
  const steel = new T.MeshStandardMaterial({
    color: 0x353d43,
    metalness: 0.5,
    roughness: 0.5,
  })
  const wire = new T.MeshBasicMaterial({ color: 0x343a3d, toneMapped: false })
  function bar(a, b, r, mat) {
    const axis = b.clone().sub(a),
      mesh = new T.Mesh(new T.CylinderGeometry(r, r, axis.length(), 6), mat)
    mesh.position.copy(a).lerp(b, 0.5)
    mesh.quaternion.setFromUnitVectors(vector(0, 1, 0), axis.normalize())
    group.add(mesh)
  }
  const tops = []
  for (let i = 0; i < 8; i++) {
    const t = i / 7,
      base = from.clone().lerp(to, t)
    base.y = field.height(base.x, base.z)
    const top = base.clone()
    top.y += 0.3
    bar(base, top, 0.023, steel)
    bar(
      top.clone().add(vector(-0.09, 0, 0)),
      top.clone().add(vector(0.09, 0, 0)),
      0.018,
      steel,
    )
    tops.push(top)
  }
  for (let i = 1; i < tops.length; i++)
    for (const offset of [-0.075, 0.075]) {
      const a = tops[i - 1].clone(),
        b = tops[i].clone()
      a.x += offset
      b.x += offset
      const middle = a.clone().lerp(b, 0.5)
      middle.y -= 0.05
      const cable = new T.QuadraticBezierCurve3(a, middle, b)
      group.add(
        new T.Mesh(new T.TubeGeometry(cable, 12, 0.008, 4, false), wire),
      )
      if (i % 3 === 1 && offset > 0) {
        const p = cable.getPoint(0.5),
          hang = p.clone()
        hang.y -= 0.075
        bar(p, hang, 0.009, steel)
        const cabin = new T.Mesh(new T.BoxGeometry(0.093, 0.082, 0.115), steel)
        cabin.position.copy(hang)
        cabin.position.y -= 0.04
        group.add(cabin)
      }
    }
}

export function createMountain(resort, index) {
  const group = new T.Group(),
    field = alpineField(index)
  addTerrain(group, field)
  function at(x, z, offset = 0.036) {
    return vector(x, field.height(x, z) + offset, z)
  }
  const base = at(-1.23, 1.73),
    middle = at(0.23, -0.34),
    peak = at(1.56, -1.62)
  const stations =
    resort.zones.length === 3
      ? [base, middle, peak]
      : resort.zones.length === 2
        ? [base, peak]
        : [middle]
  addLift(group, field, base, peak)
  const starts =
    resort.zones.length === 3
      ? [at(-0.63, 0.3), middle, peak]
      : resort.zones.length === 2
        ? [at(-0.63, 0.3), peak]
        : [middle]
  const ends = [base, at(-0.54, 1.93), at(0.18, 0.87)]
  const routes = resort.zones.map((zone, i) => {
    const pts = [],
      start = starts[i],
      end = ends[i]
    for (let k = 0; k <= 112; k++) {
      const t = k / 112,
        offset =
          Math.sin(t * Math.PI) *
          (0.35 + 0.21 * i) *
          Math.sin(t * Math.PI * (3 + i) + i)
      const x = T.MathUtils.lerp(start.x, end.x, t) + offset,
        z = T.MathUtils.lerp(start.z, end.z, t)
      pts.push(at(x, z, 0.045))
    }
    const curve = new T.CatmullRomCurve3(pts),
      color = new T.Color(trailColors[i])
    const terrainLine = new T.TubeGeometry(curve, 144, 0.022, 7, false),
      gradient = []
    const endColor = new T.Color(i === 2 ? 0xfa452b : trailColors[i])
    for (let k = 0; k <= 144; k++) {
      const c = color.clone().lerp(endColor, k / 144)
      for (let j = 0; j <= 7; j++) gradient.push(c.r, c.g, c.b)
    }
    terrainLine.setAttribute('color', new T.Float32BufferAttribute(gradient, 3))
    const core = new T.Mesh(
      terrainLine,
      new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
    )
    group.add(core)
    const shadow = new T.Mesh(
      new T.TubeGeometry(curve, 144, 0.031, 7, false),
      new T.MeshBasicMaterial({ color: 0x14262d }),
    )
    shadow.position.y = -0.023
    group.add(shadow)
    return {
      curve,
      color,
      length: curve.getLength(),
      kmh: zone.speedKmh ? (zone.speedKmh[0] + zone.speedKmh[1]) / 2 : 15,
    }
  })
  const marker = new T.Group(),
    dot = new T.Mesh(
      new T.SphereGeometry(0.049, 14, 10),
      new T.MeshBasicMaterial({ toneMapped: false }),
    )
  const halo = new T.Sprite(
    new T.SpriteMaterial({
      map: glowTexture(),
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      toneMapped: false,
    }),
  )
  halo.scale.setScalar(0.32)
  marker.add(dot, halo)
  group.add(marker)
  let progress = 0.18,
    last = -1
  function update(dt, zone) {
    const r = routes[zone]
    if (last !== zone) {
      last = zone
      progress = 0.18
      dot.material.color.copy(r.color)
      halo.material.color.copy(r.color)
    }
    progress = (progress + (dt * r.kmh) / (3.6 * r.length * 23)) % 1
    marker.position.copy(r.curve.getPointAt(progress))
    marker.position.y += 0.045
  }
  return {
    group,
    framePoints: [
      base,
      middle,
      peak.clone().add(vector(0, 0.4, 0)),
      ...routes.map((r) => r.curve.getPoint(1)),
    ],
    pins: stations.map((p) => p.clone().add(vector(0, 0.28, 0))),
    update,
  }
}
function glowTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const ctx = canvas.getContext('2d'),
    g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32)
  g.addColorStop(0, '#fff')
  g.addColorStop(0.35, 'rgba(255,255,255,.62)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  return new T.CanvasTexture(canvas)
}
