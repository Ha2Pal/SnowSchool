import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  MapPin,
  Menu,
  X,
  Plus,
  Phone,
  MessageCircle,
} from 'lucide-react'
import { FAQ_ITEMS, school, TARIFFS, money } from './data'
import RealPhoto from './components/RealPhoto'
import { HeroRotator, Marquee } from './components/HeroMotion'
import Formats from './components/Formats'
import Calculator from './components/Calculator'
import FieldGuide from './components/FieldGuide'
import TrustAndPrepSection from './components/TrustAndPrepSection'
import { makeLesson } from './lesson'
import BookingModal, { BookingJournal } from './components/BookingModal'

const navigation = [
  ['formats', 'Форматы'],
  ['lesson', 'Подобрать урок'],
  ['guide', 'Курорты и трассы'],
  ['prices', 'Цены'],
  ['about', 'О школе'],
  ['faq', 'FAQ'],
]
function Brand() {
  return (
    <a
      className="brandmark"
      href="#top"
      aria-label="Almaty Snowboard School — в начало"
    >
      <svg viewBox="0 0 52 42" width="47" height="39" aria-hidden="true">
        <path
          fill="currentColor"
          d="M1 35 21 3l5 8-15 24zm15 0L35 5l16 30H39l-6-12-7 12z"
        />
      </svg>
      <span>
        ALMATY<span>SNOWBOARD SCHOOL</span>
      </span>
    </a>
  )
}
export default function App() {
  const [booking, setBooking] = useState(null),
    [menu, setMenu] = useState(false)
  return (
    <div id="top">
      <header className="mast">
        <div className="bounds mast-row">
          <Brand />
          <nav
            aria-label="Основная навигация"
            className={menu ? 'main-nav opened' : 'main-nav'}
          >
            {navigation.map(([id, title]) => (
              <a key={id} href={'#' + id} onClick={() => setMenu(false)}>
                {title}
              </a>
            ))}
          </nav>
          <a
            className="action mast-action"
            href="#lesson"
            onClick={() => setMenu(false)}
          >
            Подобрать урок <ArrowUpRight size={16} />
          </a>
          <button
            className="menu-toggle"
            aria-label={menu ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section className="snow-hero">
          <RealPhoto name="hero" hero />
          <div className="hero-shade" />
          <div className="bounds hero-content">
            <div className="location">
              <MapPin size={14} /> Алматы, Казахстан
            </div>
            <h1>
              Первый спуск
              <br />
              начинается здесь<span>.</span>
            </h1>
            <HeroRotator book={setBooking} />
            <div className="actions">
              <a href="#lesson" className="action">
                Подобрать урок <ArrowUpRight size={18} />
              </a>
              <a href="#prices" className="action ghost-light">
                Смотреть цены <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="trust">
              <BadgeCheck size={16} /> Школа работает с {school.since} года{' '}
              <span>·</span> Сертифицированные инструкторы
            </div>
          </div>
        </section>
        <Marquee />
        <Formats book={setBooking} />
        <Calculator book={setBooking} />
        <FieldGuide book={setBooking} />
        <TrustAndPrepSection onOpenBooking={() => setBooking(makeLesson())} />
        <section id="prices" className="soft section-space">
          <div className="bounds split-section">
            <div>
              <h2>Цены на занятия</h2>
              <p className="subtle">
                Тарифы на{' '}
                <time dateTime={school.updatedAt}>
                  {new Intl.DateTimeFormat('ru-RU', {
                    dateStyle: 'long',
                    timeZone: 'UTC',
                  }).format(new Date(school.updatedAt))}
                </time>
              </p>
            </div>
            <div>
              <table className="rates">
                <thead>
                  <tr>
                    <th scope="col">Занятие</th>
                    <th scope="col">Длительность</th>
                    <th scope="col">Стоимость</th>
                  </tr>
                </thead>
                <tbody>
                  {TARIFFS.map((r) => (
                    <tr key={r.id}>
                      <th scope="row">{r.title}</th>
                      <td>{r.duration}</td>
                      <td>
                        <b>{money(r.price)}</b>
                        {r.unit && <small>{r.unit}</small>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="fine">
                {school.extra}. Инструктор бесплатно поможет подобрать
                экипировку.
              </p>
            </div>
          </div>
        </section>
        <section id="faq" className="lower-faq section-space">
          <div className="bounds split-section">
            <div>
              <h2>Частые вопросы</h2>
            </div>
            <div className="faqs">
              {FAQ_ITEMS.map(({ question, answer }) => (
                <details key={question} name="school-faq">
                  <summary>
                    {question}
                    <Plus size={18} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="end">
        <div className="bounds footer-row">
          <Brand />
          <a href={'tel:+' + school.whatsapp}>
            <Phone size={16} />
            {school.phone}
          </a>
          <a
            href={'https://wa.me/' + school.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} />
            WhatsApp <ArrowUpRight size={14} />
          </a>
          <BookingJournal />
        </div>
      </footer>
      <div className="bottom-action">
        <a href="#lesson" className="action">
          Подобрать урок <ArrowRight size={16} />
        </a>
      </div>
      {booking && (
        <BookingModal lesson={booking} onClose={() => setBooking(null)} />
      )}
    </div>
  )
}
