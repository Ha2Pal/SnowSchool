import { useState } from 'react'
import { ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react'
import { sports, levels, school, chosenTariff, money } from '../data'
import { makeLesson, quote } from '../lesson'
function Choice({ label, options, value, change }) {
  return (
    <fieldset className="choice">
      <legend>{label}</legend>
      <div className="pills">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => change(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
export default function Calculator({ book }) {
  const [step, setStep] = useState(0),
    [sport, setSport] = useState(sports[0]),
    [kid, setKid] = useState(false),
    [level, setLevel] = useState(levels[0]),
    [party, setParty] = useState('1'),
    [exact, setExact] = useState('5'),
    [goal, setGoal] = useState('Освоить базу')
  const goals = [
    'Освоить базу',
    'Улучшить технику',
    ...(!kid && level !== levels[0] ? ['Фрирайд'] : []),
  ]
  const selectedGoal = goals.includes(goal) ? goal : goals[0]
  const count = Number(party === '5+' ? exact : party)
  const validCount =
    Number.isSafeInteger(count) && count >= (party === '5+' ? 5 : 1)
  const mode =
    selectedGoal === 'Фрирайд' ? 'freeride' : count > 1 ? 'group' : 'private'
  const title =
    mode === 'freeride'
      ? 'Фрирайд с гидом'
      : kid
        ? 'Детская тренировка'
        : mode === 'group'
          ? 'Урок в мини-группе'
          : 'Индивидуальный урок'
  const lesson = makeLesson({
    sport,
    kid,
    level,
    count,
    mode,
    goal: selectedGoal,
    program: title,
  })
  const rate = chosenTariff(lesson)
  const reason =
    mode === 'freeride'
      ? 'Гид подберёт маршрут по вашему опыту и состоянию снега.'
      : count > 5
        ? 'Для компании больше пяти человек школа согласует состав групп и стоимость.'
        : kid
          ? 'Инструктор подберёт упражнения для ребёнка и согласует место встречи с родителями.'
          : mode === 'group'
            ? 'Вы сможете заниматься вместе на одном снаряде, если у участников близкий уровень.'
            : 'Инструктор посвятит всё занятие вашей технике и цели.'
  return (
    <section id="lesson" className="soft section-space">
      <div className="bounds">
        <h2>Не знаете, что выбрать?</h2>
        <div className="quiz-layout">
          <div className="quiz-box">
            <ol className="step-track">
              {['Дисциплина', 'Ученик', 'Компания и цель'].map((s, i) => (
                <li key={s}>
                  <button
                    aria-current={i === step ? 'step' : undefined}
                    onClick={() => setStep(i)}
                  >
                    <span>{i + 1}</span>
                    {s}
                  </button>
                </li>
              ))}
            </ol>
            <div className="quiz-step" key={step}>
              {step === 0 ? (
                <Choice
                  label="На чём хотите кататься?"
                  options={sports}
                  value={sport}
                  change={setSport}
                />
              ) : step === 1 ? (
                <>
                  <Choice
                    label="Кто будет заниматься?"
                    options={['Взрослый', 'Ребёнок от 5 лет']}
                    value={kid ? 'Ребёнок от 5 лет' : 'Взрослый'}
                    change={(v) => setKid(v !== 'Взрослый')}
                  />
                  <Choice
                    label="Уровень катания"
                    value={level === levels[2] ? 'Прогресс' : level}
                    options={[levels[0], levels[1], 'Прогресс']}
                    change={(v) => setLevel(v === 'Прогресс' ? levels[2] : v)}
                  />
                </>
              ) : (
                <>
                  <Choice
                    label="Сколько человек придёт?"
                    options={['1', '2', '3', '4', '5+']}
                    value={party}
                    change={setParty}
                  />
                  {party === '5+' && (
                    <label className="count-input">
                      Точное количество
                      <input
                        type="number"
                        min="5"
                        step="1"
                        value={exact}
                        onChange={(e) => setExact(e.target.value)}
                      />
                    </label>
                  )}
                  <Choice
                    label="Цель занятия"
                    options={goals}
                    value={selectedGoal}
                    change={setGoal}
                  />
                </>
              )}
            </div>
            <div className="step-actions">
              {step > 0 && (
                <button
                  className="text-action"
                  onClick={() => setStep(step - 1)}
                >
                  <ArrowLeft size={16} />
                  Назад
                </button>
              )}
              {step < 2 && (
                <button
                  className="action ink-button"
                  onClick={() => setStep(step + 1)}
                >
                  Далее <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
          <aside className="recommend" aria-live="polite">
            <small>Ваша рекомендация</small>
            <h3>{title}</h3>
            <p>{reason}</p>
            <div className="quote">
              <span>
                {sport} · {rate.duration}
              </span>
              {validCount && mode === 'group' && count <= 5 && !kid && (
                <span>
                  {count} × {money(rate.price)} =
                </span>
              )}
              <b>{validCount ? quote(lesson) : 'Уточните количество'}</b>
            </div>
            <p className="fine">{school.extra}.</p>
            <button
              className="action"
              disabled={!validCount}
              onClick={() => book(lesson)}
            >
              Перейти к заявке <ArrowUpRight size={16} />
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
