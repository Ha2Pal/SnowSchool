import { chosenTariff, initialLesson, levels, money, sports } from './data.js'

export const help = 'Помогите выбрать'
export function makeLesson(overrides = {}) {
  const lesson = {
    ...initialLesson,
    resort: help,
    count: 1,
    goal: '',
    ...overrides,
  }
  return { ...lesson, tariff: chosenTariff(lesson).id }
}
export function directionLesson(direction) {
  return makeLesson({
    program: direction.title,
    sport: sports[direction.id === 'ski' ? 1 : 0],
    mode: { group: 'group', freeride: 'freeride' }[direction.id] || 'private',
    count: direction.id === 'group' ? 2 : 1,
    kid: direction.id === 'kids',
    level: direction.id === 'freeride' ? levels[2] : levels[0],
    tariff: direction.tariffId,
  })
}
export function quote(lesson) {
  const { price } = chosenTariff(lesson)
  if (typeof price !== 'number' || lesson.count > 5) return 'Цена по запросу'
  return money(lesson.mode === 'group' ? price * (lesson.count || 1) : price)
}
