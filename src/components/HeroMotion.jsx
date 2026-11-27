import { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { DIRECTIONS } from '../data'
import { directionLesson } from '../lesson'

const phrases = [
  ['snowboard', 'Уроки сноубординга с нуля'],
  ['ski', 'Горные лыжи для взрослых'],
  ['kids', 'Занятия для детей от 5 лет'],
  ['formats', 'Индивидуально 1-на-1 и в мини-группах'],
  ['freeride', 'Фрирайд с гидом в горах Алматы'],
]
export function HeroRotator({ book }) {
  const [index, setIndex] = useState(0),
    [hover, setHover] = useState(false),
    [focus, setFocus] = useState(false)
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let timer
    function sync() {
      clearInterval(timer)
      if (
        !media.matches &&
        !hover &&
        !focus &&
        !document.hidden &&
        !document.querySelector('dialog[open]')
      )
        timer = setInterval(() => {
          if (!document.querySelector('dialog[open]'))
            setIndex((i) => (i + 1) % phrases.length)
        }, 2500)
    }
    sync()
    media.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      clearInterval(timer)
      media.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [hover, focus])
  const [id, label] = phrases[index]
  return (
    <div
      className="hero-rotator"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false)
      }}
    >
      <button
        className="rotator-link"
        onClick={() =>
          id === 'formats'
            ? document.getElementById('formats').scrollIntoView()
            : book(directionLesson(DIRECTIONS.find((d) => d.id === id)))
        }
      >
        <span key={id}>
          {label} <ArrowUpRight size={15} />
        </span>
      </button>
      <div className="rotator-controls">
        <button
          aria-label="Предыдущее направление"
          onClick={() => setIndex((index + 4) % 5)}
        >
          <ChevronLeft size={15} />
        </button>
        <button
          aria-label="Следующее направление"
          onClick={() => setIndex((index + 1) % 5)}
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  )
}
const ribbon =
  'СНОУБОРД И ГОРНЫЕ ЛЫЖИ ✦ ДЕТИ ОТ 5 ЛЕТ ✦ ШЫМБУЛАК 3 200 М ✦ ИНДИВИДУАЛЬНО И ГРУППЫ 2–5 ЧЕЛ ✦ АК-БУЛАК • ОЙ-КАРАГАЙ ✦ С 2005 ГОДА'
export function Marquee() {
  return (
    <div className="ribbon">
      <div className="ribbon-track">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} aria-hidden={i !== 0}>
            {ribbon} ✦{' '}
          </span>
        ))}
      </div>
    </div>
  )
}
