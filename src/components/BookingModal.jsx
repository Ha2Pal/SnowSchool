import { useEffect, useRef, useState } from 'react'
import { Check, Ellipsis, MessageCircle, X, ArrowUpRight } from 'lucide-react'
import { readReceipts, saveReceipt } from '../bookingJournal'
import {
  school,
  modes,
  chosenTariff,
  optionsFor,
  money,
  instructorFor,
  RESORTS_ELEVATION,
} from '../data'
import { help, quote } from '../lesson'
import Dialog from './Dialog'

export default function BookingModal({ lesson, onClose }) {
  const key = useRef(null)
  const [fields, setFields] = useState({
      name: '',
      phone: '',
      date: '',
      resort: lesson.resort,
    }),
    [chooseDate, setChooseDate] = useState(false)
  const [busy, setBusy] = useState(false),
    [number, setNumber] = useState(''),
    [error, setError] = useState('')
  const [tariff, setTariff] = useState(lesson.tariff)
  const selected = { ...lesson, tariff, resort: fields.resort }
  const options = optionsFor(selected)
  const rate = chosenTariff(selected),
    trainer = instructorFor(lesson),
    total = quote(selected),
    date = chooseDate ? fields.date : help
  const title = lesson.program || 'Запись на занятие'
  const today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Almaty',
  }).format(new Date())
  const recap = [
    modes[lesson.mode],
    lesson.sport,
    lesson.kid ? 'Ребёнок от 5 лет' : 'Взрослый',
    lesson.level,
  ]
  const text = [
    school.name,
    number && '№ ' + number,
    title,
    recap.join(' · '),
    'Участников: ' + lesson.count,
    lesson.goal && 'Цель: ' + lesson.goal,
    'Длительность: ' + rate.duration,
    'Инструктор: ' + trainer,
    'Стоимость: ' + total,
    'Курорт: ' + fields.resort,
    'Дата: ' + (date || help),
    fields.name && 'Имя: ' + fields.name,
    fields.phone && 'Телефон: ' + fields.phone,
  ]
    .filter(Boolean)
    .join('\n')
  const wa = (
    <a
      className="action outline"
      href={
        'https://wa.me/' + school.whatsapp + '?text=' + encodeURIComponent(text)
      }
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={16} /> Написать в WhatsApp
    </a>
  )
  function update(name, value) {
    setFields({ ...fields, [name]: value })
    setError('')
  }
  async function submit(event) {
    event.preventDefault()
    if (busy) return
    if (
      !fields.name.trim() ||
      !/^\d{7,15}$/.test(fields.phone.replace(/\D/g, ''))
    ) {
      setError('Проверьте имя и номер телефона.')
      return
    }
    setBusy(true)
    setError('')
    try {
      key.current ??= crypto.randomUUID()
      const record = {
        name: fields.name.trim(),
        phone: fields.phone,
        date,
        lesson: selected,
      }
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...record, key: key.current }),
      })
      const answer = await res.json()
      if (!res.ok || !answer.number)
        throw new Error(answer.error || 'Не удалось отправить заявку.')
      try {
        saveReceipt(key.current, {
          ...record,
          number: answer.number,
          created: new Date().toISOString(),
          trainer,
          rate,
          total,
        })
      } catch {
        setError(
          'Заявка принята. Браузеру не удалось сохранить копию в журнале.',
        )
      }
      setNumber(answer.number)
    } catch {
      setError(
        'Не удалось отправить заявку. Попробуйте ещё раз или напишите в WhatsApp.',
      )
    } finally {
      setBusy(false)
    }
  }
  return (
    <Dialog
      title={title}
      onClose={() => {
        if (!busy) onClose()
      }}
    >
      <div className="dialog-pad booking">
        {number ? (
          <>
            <Check size={32} />
            <small>№ {number}</small>
            <h2>Заявка получена.</h2>
            <p>
              Мы свяжемся с вами, чтобы подтвердить время, инструктора и точку
              встречи.
            </p>
            {wa}
          </>
        ) : (
          <>
            <h2>{title}</h2>
            <div className="book-summary">
              <b>{recap.join(' · ')}</b>
              <span>
                {rate.duration} · Участников: {lesson.count}
              </span>
              {lesson.goal && <span>Цель: {lesson.goal}</span>}
              <span>{trainer}</span>
              <strong>{total}</strong>
            </div>
            <form onSubmit={submit}>
              <fieldset disabled={busy}>
                {options.length > 1 && (
                  <label>
                    Длительность
                    <select
                      value={tariff}
                      onChange={(e) => setTariff(e.target.value)}
                    >
                      {options.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.duration} · {money(r.price)}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                <label>
                  Имя
                  <input
                    required
                    maxLength="100"
                    autoComplete="given-name"
                    value={fields.name}
                    onChange={(e) => update('name', e.target.value)}
                  />
                </label>
                <label>
                  Телефон / WhatsApp
                  <input
                    required
                    type="tel"
                    autoComplete="tel"
                    maxLength="30"
                    placeholder="+7"
                    value={fields.phone}
                    onChange={(e) => update('phone', e.target.value)}
                  />
                </label>
                <label>
                  Желаемая дата
                  <select
                    value={chooseDate ? 'date' : 'help'}
                    onChange={(e) => setChooseDate(e.target.value === 'date')}
                  >
                    <option value="help">{help}</option>
                    <option value="date">Указать дату</option>
                  </select>
                </label>
                {chooseDate && (
                  <label>
                    Дата занятия
                    <input
                      required
                      type="date"
                      min={today}
                      value={fields.date}
                      onChange={(e) => update('date', e.target.value)}
                    />
                  </label>
                )}
                <label>
                  Курорт
                  <select
                    value={fields.resort}
                    onChange={(e) => update('resort', e.target.value)}
                  >
                    {[help, ...RESORTS_ELEVATION.map((r) => r.name)].map(
                      (s) => (
                        <option key={s}>{s}</option>
                      ),
                    )}
                  </select>
                </label>
                <button className="action" disabled={busy}>
                  {busy ? 'Отправляем…' : 'Отправить заявку'}
                  <ArrowUpRight size={16} />
                </button>
              </fieldset>
            </form>
            {wa}
          </>
        )}
        {error && <p role="alert">{error}</p>}
      </div>
    </Dialog>
  )
}
export function BookingJournal() {
  const dialog = useRef(null)
  const menu = useRef(null)
  const [receipts, setReceipts] = useState([])
  const [unavailable, setUnavailable] = useState(false)
  function refresh() {
    try {
      setReceipts(readReceipts())
      setUnavailable(false)
    } catch {
      setUnavailable(true)
    }
  }
  useEffect(() => {
    const sync = () => {
      if (dialog.current?.open) refresh()
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  function open() {
    menu.current.open = false
    refresh()
    dialog.current.showModal()
    document.body.classList.add('modal-open')
  }
  return (
    <>
      <details className="journal-menu" ref={menu}>
        <summary aria-label="Служебное меню" title="Служебное меню">
          <Ellipsis size={18} />
        </summary>
        <button onClick={open}>Журнал заявок (демо)</button>
      </details>
      <dialog
        className="booking-modal journal"
        ref={dialog}
        aria-labelledby="journal-title"
        onClose={() => {
          document.body.classList.remove('modal-open')
          menu.current.querySelector('summary').focus({ preventScroll: true })
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="modal-body">
          <button
            className="close"
            aria-label="Закрыть журнал"
            onClick={() => dialog.current.close()}
          >
            <X size={18} />
          </button>
          <h2 id="journal-title">Журнал заявок (демо)</h2>
          <p className="journal-note">
            Заявки, отправленные из этого браузера.
          </p>
          {unavailable ? (
            <p>Хранилище браузера недоступно.</p>
          ) : receipts.length === 0 ? (
            <p>Отправленных заявок пока нет.</p>
          ) : (
            <ol className="receipts">
              {receipts.map((r) => (
                <li key={r.number}>
                  <div>
                    <strong>{r.number}</strong>
                    <time dateTime={r.date === help ? undefined : r.date}>
                      {r.date.split('-').reverse().join('.')}
                    </time>
                  </div>
                  <b>
                    {r.name} · {r.phone}
                  </b>
                  {r.lesson.program && <p>{r.lesson.program}</p>}
                  <p>
                    {modes[r.lesson.mode]} ·{' '}
                    {r.lesson.kid ? 'Ребёнок 5+' : 'Взрослый'} ·{' '}
                    {r.lesson.sport}
                  </p>
                  <p>
                    {r.lesson.resort} · {r.lesson.level} · {r.rate.duration}
                  </p>
                  <p>{r.trainer}</p>
                  {r.lesson.count && (
                    <p>
                      Участников: {r.lesson.count} · {r.lesson.goal}
                    </p>
                  )}
                  <span>
                    {r.total || money(r.rate.price)}
                    {!r.total && r.lesson.mode === 'group' && ' / чел.'}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </dialog>
    </>
  )
}
