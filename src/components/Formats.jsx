import { useState } from 'react'
import { ArrowUpRight, ArrowRight, UsersRound, UserRound } from 'lucide-react'
import {
  DIRECTIONS,
  sports,
  trainers,
  TARIFFS,
  money,
  optionsFor,
} from '../data'
import { directionLesson } from '../lesson'
import RealPhoto from './RealPhoto'
import Dialog from './Dialog'

const images = {
  snowboard: 'private',
  ski: 'trainer-2',
  group: 'group',
  kids: 'kids',
  freeride: 'hero',
}
const filters = [
  ['all', 'Все направления'],
  ['zero', 'Начинаю с нуля'],
  ['riding', 'Уже катаюсь'],
  ['kids', 'Ищу занятие для ребёнка'],
]
const cardCopy = {
  snowboard: ['Любой уровень', 'Стойка, смена канта и связанные повороты.'],
  ski: ['С нуля', 'От первого торможения до уверенной дуги.'],
  group: ['Любой уровень', 'Один снаряд и близкий уровень у всей группы.'],
  kids: ['Дети 5+', 'Первые самостоятельные спуски в своём темпе.'],
  freeride: ['Опытным', 'Маршрут вне трасс с горным гидом.'],
}
export default function Formats({ book }) {
  const [filter, setFilter] = useState('all'),
    [active, setActive] = useState(null)
  const [discipline, setDiscipline] = useState(sports[0])
  const rates = Object.fromEntries(TARIFFS.map((r) => [r.id, r]))
  function open(direction) {
    setDiscipline(direction.id === 'ski' ? sports[1] : sports[0])
    setActive(direction)
  }
  const suggested =
    active?.id === 'freeride'
      ? ['Гид по фрирайду']
      : trainers
          .filter(
            (t) =>
              t.kid === (active?.id === 'kids') &&
              t.sports.includes(discipline),
          )
          .map((t) => t.title)
  return (
    <section id="formats" className="bounds section-space">
      <h2>Форматы занятий</h2>
      <div className="compare-grid">
        {[
          {
            id: 'group',
            title: 'Групповые уроки',
            meta: '2–5 человек',
            copy: 'Тем, кто хочет учиться вместе с участниками своего уровня.',
            price: 'от ' + money(rates.g120.price) + ' / чел',
            link: 'Смотреть групповые',
            Icon: UsersRound,
          },
          {
            id: 'snowboard',
            title: 'Индивидуальные уроки',
            meta: '1 на 1 с инструктором',
            copy: 'Тем, кто хочет начать в своём темпе или поработать над конкретным элементом техники.',
            price: 'от ' + money(rates.p90.price) + ' / урок',
            link: 'Смотреть индивидуальные',
            Icon: UserRound,
          },
        ].map(({ id, title, meta, copy, price, link, Icon }) => (
          <article className={'compare-card format-' + id} key={id}>
            <div className="compare-copy">
              <div className="format-meta">
                <Icon size={17} />
                {meta}
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
              <b>{price}</b>
              <button
                className="text-action"
                onClick={() => open(DIRECTIONS.find((d) => d.id === id))}
              >
                {link}
                <ArrowRight size={15} />
              </button>
            </div>
            <RealPhoto name={images[id]} />
          </article>
        ))}
      </div>
      <div className="catalog-head">
        <h2>Направления</h2>
        <div className="pills">
          {filters.map(([key, title]) => (
            <button
              key={key}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {title}
            </button>
          ))}
        </div>
      </div>
      <div className="catalog-grid">
        {DIRECTIONS.filter(
          (d) => filter === 'all' || d.tags.includes(filter),
        ).map((d) => (
          <button key={d.id} className="lesson-card" onClick={() => open(d)}>
            <div className="lesson-shot">
              <RealPhoto name={images[d.id]} />
              <span className="level-badge">{cardCopy[d.id][0]}</span>
            </div>
            <div className="lesson-copy">
              <h3>{d.title}</h3>
              <div>
                <span>{cardCopy[d.id][1]}</span>
                <ArrowUpRight size={17} />
              </div>
            </div>
          </button>
        ))}
      </div>
      {active && (
        <Dialog title={active.title} onClose={() => setActive(null)}>
          <RealPhoto name={images[active.id]} />
          <div className="dialog-pad">
            <h2>{active.title}</h2>
            {
              <div className="pills">
                {sports.map((s) => (
                  <button
                    key={s}
                    aria-pressed={s === discipline}
                    onClick={() => {
                      setDiscipline(s)
                      if (['ski', 'snowboard'].includes(active.id)) {
                        setActive(
                          DIRECTIONS.find(
                            (d) =>
                              d.id === (s === sports[1] ? 'ski' : 'snowboard'),
                          ),
                        )
                      }
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            }
            <dl className="details-list">
              {[
                ['Начинаю с нуля', active.beginnerScenario],
                ['Уже катаюсь', active.ridingScenario],
                ['Подходящий инструктор', suggested.join(', ')],
                ['Прокат и ски-пасс', active.rentalAndSkiPass],
                [
                  'Встреча на горе',
                  active.childHandoff ||
                    'Гид согласует маршрут и место встречи после записи.',
                ],
              ].map(([title, desc]) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{desc}</dd>
                </div>
              ))}
            </dl>
            <dl className="lesson-prices" aria-label="Тарифы направления">
              {optionsFor(directionLesson(active)).map((r) => (
                <div key={r.id}>
                  <dt>{r.duration}</dt>
                  <dd>
                    {money(r.price)} {r.unit}
                  </dd>
                </div>
              ))}
            </dl>
            <button
              className="action"
              onClick={() => {
                const lesson = { ...directionLesson(active), sport: discipline }
                setActive(null)
                book(lesson)
              }}
            >
              Записаться на этот урок <ArrowUpRight size={16} />
            </button>
          </div>
        </Dialog>
      )}
    </section>
  )
}
