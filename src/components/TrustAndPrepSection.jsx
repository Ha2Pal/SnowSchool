import React, { useState } from 'react'
import { Check, ShieldCheck, Backpack, Ticket, Award, ArrowUpRight } from 'lucide-react'

const INCLUDED_ITEMS = [
  'Работа сертифицированного инструктора (1-на-1 или в мини-группе 2–5 чел.)',
  'Постановка правильной стойки, безопасного торможения и первых поворотов',
  'Бесплатная помощь инструктора с подбором ботинок, доски или лыж в прокате',
  'Подбор учебного склона строго под ваш уровень и контроль скорости',
  'Короткий разбор техники и фиксация прогресса на склоне',
]

const CHECKLIST_ITEMS = [
  { id: 'jacket', label: 'Непромокаемая куртка и штаны (мембрана)', note: 'Обычные джинсы быстро промокнут' },
  { id: 'gloves', label: 'Тёплые горнолыжные перчатки или варежки', note: 'Вязаные варежки не подходят' },
  { id: 'thermal', label: 'Термобельё и высокие носки без грубых швов', note: 'Для комфорта в ботинках' },
  { id: 'goggles', label: 'Горнолыжная маска или солнцезащитные очки', note: 'В горах яркое солнце и ветер' },
  { id: 'helmet', label: 'Защитный шлем (обязательно детям, советуем всем)', note: 'Можно взять в прокате на горе' },
  { id: 'buff', label: 'Бафф / балаклава и крем SPF от горного солнца', note: 'Защита лица на высоте 2200+ м' },
]

export default function TrustAndPrepSection({ onOpenBooking }) {
  const [checked, setChecked] = useState({
    jacket: true,
    gloves: true,
    thermal: false,
    goggles: false,
    helmet: false,
    buff: false,
  })

  const toggleItem = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const readyCount = Object.values(checked).filter(Boolean).length

  return (
    <section
      id="about"
      className="relative bg-[#0B0B0D] text-white py-20 md:py-28 border-t border-zinc-800/80 overflow-hidden"
    >
      {/* Мягкое студийное жёлто-бирюзовое свечение на фоне */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,230,0,0.08),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(34,211,238,0.06),transparent_50%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 space-y-20">
        {/* 1. МИНИ-ИСТОРИЯ ШКОЛЫ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141418] border border-zinc-800 text-xs font-semibold uppercase tracking-wider text-zinc-200">
              <Award className="w-3.5 h-3.5 text-[#FFE600]"/>
              На склонах Алматы с 2005 года
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
              20+ лет ставим на сноуборд и лыжи{' '}
              <span className="text-[#FFE600]">без страха и травм.</span>
            </h2>

            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
              <strong className="text-white">Almaty Snowboard School</strong> выросла из любви к горам Заилийского Алатау и к тому моменту, когда у ученика получается первый уверенный поворот. Мы не гоним по сложным трассам ради галочки — работаем по методике, где каждый шаг понятен и безопасен для взрослых и детей от 5 лет.
            </p>

            {/* 3 факта доверия */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-zinc-800">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#FFE600] tabular-nums">с 2005</div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-1">опыт команды в горах Алматы</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">4 курорта</div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-1">Шымбулак, Ак-Булак, Ой-Карагай, Лесная Сказка</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#22D3EE] tabular-nums">от 5 лет</div>
                <div className="text-xs sm:text-sm text-zinc-400 mt-1">бережный старт для детей и новичков</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-[#141418] aspect-[4/3]">
              <img
                src="/images/group.jpg"
                alt="Инструкторы и ученики Almaty Snowboard School на склоне"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-[#0B0B0D]/90 backdrop-blur-md border border-zinc-800 rounded-xl px-4 py-3 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-white">Сертифицированная команда</div>
                  <div className="text-xs text-zinc-400">Индивидуальный подход и контроль скорости</div>
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#FFE600] text-[#0B0B0D] text-xs font-extrabold">
                  PRO
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. ЧТО ВХОДИТ В УСЛУГИ + ИНТЕРАКТИВНЫЙ ЧЕК-ЛИСТ «ЧТО ВЗЯТЬ С СОБОЙ» */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Левая карточка: Что входит и что отдельно */}
          <div className="rounded-2xl bg-[#141418] border border-zinc-800 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#22D3EE]">
                  <ShieldCheck className="w-4 h-4"/>
                  Прозрачные условия
                </span>
                <span className="text-xs text-zinc-500">Без скрытых доплат</span>
              </div>

              <h3 className="text-2xl font-extrabold tracking-tight text-white">Что входит в стоимость урока</h3>

              <ul className="space-y-3.5">
                {INCLUDED_ITEMS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-zinc-300">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#FFE600] text-[#0B0B0D] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]"/>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Отдельная плашка про ски-пасс и прокат */}
            <div className="rounded-xl bg-[#0B0B0D] border border-[#FFE600]/30 p-4 flex items-start gap-3">
              <Ticket className="w-5 h-5 text-[#FFE600] shrink-0 mt-0.5"/>
              <div className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                <strong className="text-white block mb-0.5">Оплачивается отдельно в кассе курорта:</strong>
                Ски-пасс (подъёмник) и прокат снаряжения. Если у вас нет своего комплекта, инструктор встретит вас у проката и бесплатно поможет подобрать правильную ростовку.
              </div>
            </div>
          </div>

          {/* Правая карточка: Интерактивный чек-лист подготовки */}
          <div className="rounded-2xl bg-[#141418] border border-zinc-800 border-t-2 border-t-[#FFE600] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFE600]">
                  <Backpack className="w-4 h-4"/>
                  Памятка перед выездом
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFE600]/15 text-[#FFE600] border border-[#FFE600]/30 tabular-nums">
                  Готово: {readyCount} из {CHECKLIST_ITEMS.length}
                </span>
              </div>

              <h3 className="text-2xl font-extrabold tracking-tight text-white">Что взять с собой на гору</h3>
              <p className="text-sm text-zinc-400">Отметьте пункты, чтобы ничего не забыть перед первым занятием:</p>

              <div className="space-y-2.5 pt-1">
                {CHECKLIST_ITEMS.map((item) => {
                  const isDone = !!checked[item.id]
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className={`w-full text-left rounded-xl border px-4 py-3 transition-all flex items-start gap-3 ${
                        isDone
                          ? 'bg-[#FFE600]/[0.07] border-[#FFE600]/50'
                          : 'bg-[#0B0B0D] border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isDone
                            ? 'bg-[#FFE600] border-[#FFE600] text-[#0B0B0D]'
                            : 'border-zinc-600 bg-transparent'
                        }`}
                      >
                        {isDone && <Check className="w-3.5 h-3.5 stroke-[3]"/>}
                      </span>
                      <div>
                        <div className={`text-sm font-semibold ${isDone ? 'text-white' : 'text-zinc-200'}`}>
                          {item.label}
                        </div>
                        <div className="text-xs text-zinc-500 mt-0.5">{item.note}</div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking && onOpenBooking()}
              className="w-full py-3.5 px-5 rounded-xl bg-[#FFE600] hover:bg-[#F5DC00] text-[#0B0B0D] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-[0_0_25px_rgba(255,230,0,0.2)]"
            >
              Записаться на занятие
              <ArrowUpRight className="w-4 h-4"/>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
