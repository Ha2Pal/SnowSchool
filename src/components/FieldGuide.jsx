import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { RESORTS_ELEVATION, levels } from '../data'
import { makeLesson } from '../lesson'
import RealPhoto from './RealPhoto'
import { mapReadings, altitude } from './mapReadings'
const SceneView = lazy(() => import('./SceneView'))
const steps = [
  ['private', 'Правильная стойка и баланс'],
  ['group', 'Безопасное торможение'],
  ['kids', 'Первые связанные повороты'],
]
function Snow() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext('2d')
    if (!ctx) return
    const flakes = Array.from({ length: 48 }, () => [
        Math.random(),
        Math.random(),
        0.55 + Math.random(),
      ]),
      media = matchMedia('(prefers-reduced-motion: reduce)')
    let width = 1,
      height = 1,
      visible = false,
      raf = 0,
      elapsed = 0,
      last = 0
    function draw(now) {
      if (!visible || document.hidden) return
      elapsed += last ? Math.min(40, now - last) : 0
      last = now
      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 0.7
      ctx.strokeStyle = 'rgba(103,162,171,.16)'
      for (let k = -2; k < Math.ceil(height / 19) + 3; k++) {
        ctx.beginPath()
        for (let x = 0; x < width + 12; x += 12) {
          const y =
            k * 19 +
            24 * Math.sin(x / 145 + k * 0.09) +
            13 * Math.sin(x / 73 - k * 0.14)
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
      ctx.fillStyle = 'rgba(219,245,249,.58)'
      for (const [x, y, r] of flakes) {
        ctx.beginPath()
        ctx.arc(
          x * width + 9 * Math.sin(elapsed / 4500 + y * 12),
          (y * height + elapsed * 0.015 * r) % height,
          r,
          0,
          Math.PI * 2,
        )
        ctx.fill()
      }
      if (!media.matches) raf = requestAnimationFrame(draw)
    }
    function schedule() {
      cancelAnimationFrame(raf)
      last = 0
      if (visible && !document.hidden) raf = requestAnimationFrame(draw)
    }
    const resize = new ResizeObserver(() => {
      width = canvas.width = canvas.clientWidth
      height = canvas.height = canvas.clientHeight
      schedule()
    })
    resize.observe(canvas)
    const io = new IntersectionObserver((e) => {
      visible = e[0].isIntersecting
      schedule()
    })
    io.observe(canvas)
    media.addEventListener('change', schedule)
    document.addEventListener('visibilitychange', schedule)
    return () => {
      resize.disconnect()
      io.disconnect()
      cancelAnimationFrame(raf)
      media.removeEventListener('change', schedule)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [])
  return <canvas ref={ref} className="showroom-snow" aria-hidden="true" />
}
function Stage(props) {
  const ref = useRef(null),
    [near, setNear] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: '250px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className="stage-frame">
      {near && (
        <Suspense
          fallback={<div className="webgl-stage">Загружаем модель…</div>}
        >
          <SceneView {...props} />
        </Suspense>
      )}
    </div>
  )
}
function Mountain({ book }) {
  const [index, setIndex] = useState(0),
    [zone, setZone] = useState(0)
  const resort = RESORTS_ELEVATION[index],
    area = resort.zones[zone],
    station = mapReadings(resort)[zone]
  return (
    <article className="instrument mountain-guide">
      <h2>Высоты и трассы курортов Алматы</h2>
      <div className="pills night-pills">
        {RESORTS_ELEVATION.map((r, i) => (
          <button
            key={r.name}
            aria-pressed={i === index}
            onClick={() => {
              setIndex(i)
              setZone(0)
            }}
          >
            {r.name}
          </button>
        ))}
      </div>
      <div className="resort-layout">
        <div className="exhibit">
          <Stage index={index} zone={zone} selectZone={setZone} />
          <div className="exhibit-caption">
            <span>Модель рельефа · высоты и уклоны ориентировочные</span>
            <strong>до {resort.topM.toLocaleString('ru-RU')} м</strong>
          </div>
        </div>
        <div className="route-panel">
          <label className="zone-select">
            Зона катания
            <select
              value={zone}
              onChange={(e) => setZone(Number(e.target.value))}
            >
              {resort.zones.map((a, i) => (
                <option key={a.name} value={i}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>
          <dl className="instrument-specs">
            {[
              [
                'Высотная отметка',
                station.name + ' · ' + altitude(station.height),
              ],
              ['Уклон на схеме', area.slope + ' · ' + station.angle + '°'],
              ['Уровень', area.level],
              [
                'Комфортная скорость',
                area.speedKmh
                  ? area.speedKmh.join('–') + ' км/ч'
                  : 'По условиям на склоне',
              ],
            ].map(([key, val]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{val}</dd>
              </div>
            ))}
          </dl>
          <button
            className="text-action"
            onClick={() =>
              book(
                makeLesson({
                  resort: resort.name,
                  goal: 'Катание в зоне «' + area.name + '»',
                  level: levels[Math.min(zone, 2)],
                }),
              )
            }
          >
            Записаться на этот курорт <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  )
}
export default function FieldGuide({ book }) {
  return (
    <section id="guide" className="night section-space">
      <Snow />
      <div className="bounds">
        <h2>Как проходит первый урок: 3 этапа на склоне</h2>
        <ol className="slope-steps">
          {steps.map(([photo, title], i) => (
            <li key={photo}>
              <RealPhoto name={photo} />
              <h3>
                <span>{String(i + 1).padStart(2, '0')}.</span> {title}
              </h3>
            </li>
          ))}
        </ol>
        <Mountain book={book} />
      </div>
    </section>
  )
}
