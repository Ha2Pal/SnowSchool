import { useEffect, useRef, useState } from 'react'
import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RESORTS_ELEVATION } from '../data'
import { createMountain } from './mountainModel'
import { mapReadings, altitude } from './mapReadings'

function disposeModel(group) {
  const materials = new Set()
  group.traverse((obj) => {
    obj.geometry?.dispose()
    if (obj.material) materials.add(obj.material)
  })
  for (const material of materials) {
    material.map?.dispose()
    material.dispose()
  }
}

export default function SceneView({ index, zone, selectZone }) {
  const host = useRef(null),
    labels = useRef([]),
    engine = useRef(null),
    currentZone = useRef(zone)
  const [unavailable, setUnavailable] = useState(false)
  const resort = RESORTS_ELEVATION[index]
  useEffect(() => {
    currentZone.current = zone
  }, [zone])
  useEffect(() => {
    const node = host.current,
      canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2', {
      antialias: true,
      powerPreference: 'low-power',
    })
    if (!gl) {
      setUnavailable(true)
      return
    }
    let renderer
    try {
      renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true })
    } catch {
      setUnavailable(true)
      return
    }
    node.prepend(canvas)
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
    renderer.toneMapping = T.ACESFilmicToneMapping
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(34, 1, 0.05, 80)
    scene.background = new T.Color(0x263743)
    scene.fog = new T.FogExp2(0x263743, 0.074)
    const controls = new OrbitControls(camera, canvas)
    controls.enableDamping = true
    controls.enablePan = false
    controls.enableZoom = false
    controls.rotateSpeed = 0.65
    controls.minPolarAngle = 0.23
    controls.maxPolarAngle = 1.12
    scene.add(new T.HemisphereLight(0xf5faff, 0x3b414c, 1.12))
    const sun = new T.DirectionalLight(0xfff7e8, 2.25)
    sun.position.set(-4, 7, 4)
    scene.add(sun)
    function fitCamera() {
      if (!state.model) return
      const points = state.model.framePoints
      new T.Box3().setFromPoints(points).getCenter(controls.target)
      const back = new T.Vector3(-0.45, 0.58, 1).normalize()
      const right = new T.Vector3().crossVectors(camera.up, back).normalize()
      const up = new T.Vector3().crossVectors(back, right)
      const tangent = Math.tan(T.MathUtils.degToRad(camera.fov / 2))
      let distance = 5.6
      for (const p of points) {
        const delta = p.clone().sub(controls.target)
        const fit = Math.max(
          Math.abs(delta.dot(up)) / 0.72,
          Math.abs(delta.dot(right)) / (0.73 * camera.aspect),
        )
        distance = Math.max(distance, delta.dot(back) + fit / tangent)
      }
      camera.position.copy(controls.target).addScaledVector(back, distance)
      controls.update()
    }
    const state = { scene, model: null, fitCamera }
    engine.current = state
    function resize() {
      const w = node.clientWidth,
        h = node.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
      fitCamera()
    }
    const sizes = new ResizeObserver(resize)
    sizes.observe(node)
    resize()
    const projected = new T.Vector3(),
      reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false,
      raf = 0,
      previous = 0
    function render(time) {
      if (!visible || document.hidden) return
      const dt = previous ? Math.min(0.05, (time - previous) / 1000) : 0
      previous = time
      controls.update(dt)
      if (state.model) {
        state.model.update(reduced.matches ? 0 : dt, currentZone.current)
        renderer.render(scene, camera)
        state.model.pins.forEach((point, i) => {
          const el = labels.current[i]
          if (!el) return
          projected.copy(point).project(camera)
          const u = projected.x * 0.5 + 0.5,
            v = 0.5 - projected.y * 0.5
          el.hidden =
            u < 0 || u > 1 || v < 0 || v > 1 || Math.abs(projected.z) > 1
          el.style.left = 'clamp(47px,' + u * 100 + '%,calc(100% - 47px))'
          el.style.top = 'clamp(35px,' + v * 100 + '%,97%)'
        })
      }
      raf = requestAnimationFrame(render)
    }
    function schedule() {
      cancelAnimationFrame(raf)
      previous = 0
      if (visible && !document.hidden) raf = requestAnimationFrame(render)
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      schedule()
    })
    io.observe(node)
    document.addEventListener('visibilitychange', schedule)
    return () => {
      engine.current = null
      io.disconnect()
      sizes.disconnect()
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', schedule)
      controls.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  }, [])
  useEffect(() => {
    const state = engine.current
    if (!state) return
    const model = createMountain(resort, index)
    state.scene.add(model.group)
    state.model = model
    state.fitCamera()
    return () => {
      state.model = null
      state.scene.remove(model.group)
      disposeModel(model.group)
    }
  }, [index, resort])
  return (
    <div
      className="webgl-stage"
      ref={host}
      role="group"
      aria-label={'Объёмная схема рельефа · ' + resort.name}
    >
      {unavailable ? (
        <p>
          Для вращения карты требуется WebGL 2. Выберите трассу в панели
          курорта.
        </p>
      ) : (
        mapReadings(resort).map((s, i) => (
          <button
            key={s.name}
            className="altitude-label"
            aria-pressed={zone === i}
            ref={(el) => {
              labels.current[i] = el
            }}
            onClick={() => selectZone(i)}
          >
            <span>{s.name}</span>
            <b>
              {altitude(s.height)} · {s.angle}°
            </b>
          </button>
        ))
      )}
    </div>
  )
}
