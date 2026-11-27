export const school = {
  updatedAt: '2026-11-20',
  name: 'Almaty Snowboard School',
  contact: 'Артур Ковалевский',
  team: 'Сертифицированные инструкторы с опытом от 10 до 40 лет. Школа подтвердит имя вашего тренера при записи.',
  aboutUrl: 'https://snow-school.kz/ru/about/',
  since: 2005,
  phone: '+7 777 525 98 85',
  whatsapp: '77775259885',
  extra: 'Ски-пасс и прокат снаряжения оплачиваются отдельно в кассе курорта',
  intro:
    'Уроки для взрослых и детей от 5 лет на Шымбулаке, в Ой-Карагае и Ак-Булаке.',
}
export const sports = ['Сноуборд', 'Горные лыжи']
export const levels = [
  'С нуля',
  'Уверенный спуск',
  'Карвинг / Прогресс',
  'Уточним при записи',
]
export const programs = [
  {
    title: 'Первый спуск с нуля',
    mode: 'private',
    tariff: 'p120',
    kid: false,
    level: levels[0],
    image: 'private',
  },
  {
    title: 'Детский старт 5+',
    mode: 'private',
    tariff: 'k90',
    kid: true,
    level: levels[0],
    image: 'kids',
  },
  {
    title: 'Интенсив в мини-группе',
    mode: 'group',
    tariff: 'g120',
    kid: false,
    level: levels[1],
    image: 'group',
  },
  {
    title: 'Фрирайд с гидом',
    mode: 'freeride',
    tariff: 'guide',
    kid: false,
    level: levels[1],
    image: 'hero',
  },
]
// Высоты указаны в метрах, диапазоны скорости — в км/ч по данным каталога.
// Для зон без числового ориентира скорость выбирают по условиям на склоне.
export const RESORTS_ELEVATION = [
  {
    name: 'Шымбулак',
    baseM: 2260,
    topM: 3200,
    detail: 'От учебного склона до верхних участков у Талгарского перевала.',
    zones: [
      {
        name: 'Профессорский склон',
        slope: 'Пологий',
        speedKmh: [10, 20],
        level: 'Новичок',
      },
      {
        name: 'Белый мишка',
        slope: 'Умеренный',
        speedKmh: [25, 40],
        level: 'Продолжающий',
      },
      {
        name: 'Талгарский перевал',
        slope: 'Крутые участки',
        speedKmh: [45, 65],
        level: 'Эксперт',
      },
    ],
  },
  {
    name: 'Ак-Булак',
    baseM: 1650,
    topM: 2664,
    detail:
      'Учебный склон, широкие синие трассы и более сложные верхние участки.',
    zones: [
      {
        name: 'Учебный склон',
        slope: 'Пологий',
        speedKmh: [10, 18],
        level: 'Новичок',
      },
      {
        name: 'Широкие синие трассы',
        slope: 'Умеренный',
        speedKmh: [25, 45],
        level: 'Продолжающий',
      },
      {
        name: 'Верхние участки',
        slope: 'Крутой',
        speedKmh: null,
        level: 'Опытный',
      },
    ],
  },
  {
    name: 'Ой-Карагай',
    baseM: 1550,
    topM: 1820,
    detail: 'Лесные трассы для первого спуска и отработки карвинга.',
    zones: [
      {
        name: 'Лесные трассы',
        slope: 'Мягкий уклон',
        speedKmh: [10, 25],
        level: 'Новичок',
      },
      {
        name: 'Участки для карвинга',
        slope: 'Переменный',
        speedKmh: null,
        level: 'Продолжающий',
      },
    ],
  },
  {
    name: 'Лесная Сказка',
    baseM: null,
    topM: 1650,
    detail: 'Учебная зона для первого знакомства со снегом и занятий с детьми.',
    zones: [
      {
        name: 'Учебные склоны',
        slope: 'Пологий',
        speedKmh: [8, 15],
        level: 'Новичок, дети от 5 лет',
      },
    ],
  },
]
export const resorts = RESORTS_ELEVATION

export const TARIFFS = [
  {
    id: 'p90',
    mode: 'private',
    title: 'Индивидуальный урок',
    duration: '1,5 часа',
    price: 45000,
    unit: 'за урок',
  },
  {
    id: 'p120',
    mode: 'private',
    title: 'Индивидуальный урок',
    duration: '2 часа',
    price: 60000,
    unit: 'за урок',
  },
  {
    id: 'half',
    mode: 'private',
    title: 'Полдня',
    duration: '3 часа',
    price: 120000,
    unit: 'за урок',
  },
  {
    id: 'day',
    mode: 'private',
    title: 'Полный день',
    duration: '6 часов',
    price: 240000,
    unit: 'за урок',
  },
  {
    id: 'night',
    mode: 'private',
    title: 'Ночное катание',
    duration: '2 часа',
    price: 80000,
    unit: 'за урок',
  },
  {
    id: 'g120',
    mode: 'group',
    title: 'Групповой урок (2–5 человек)',
    duration: '2 часа',
    price: 40000,
    unit: 'с человека',
  },
  {
    id: 'k90',
    mode: 'kids',
    title: 'Детская тренировка (от 5 лет)',
    duration: '1,5 часа',
    price: 45000,
    unit: 'за урок',
  },
  {
    id: 'guide',
    mode: 'freeride',
    title: 'Внетрассовое катание с гидом',
    duration: 'Полный день',
    price: 240000,
    unit: 'за день',
  },
]

const byId = Object.fromEntries(TARIFFS.map((rate) => [rate.id, rate]))
// Сохраняем идентификаторы и подписи выбора длительности для действующих форм.
export const tariffs = {
  private: TARIFFS.filter((rate) => rate.mode === 'private').map((rate) =>
    ['half', 'day', 'night'].includes(rate.id)
      ? { ...rate, duration: rate.title + ' · ' + rate.duration }
      : rate,
  ),
  group: [byId.g120],
  kidPrivate: [byId.k90],
  kidGroup: [{ ...byId.k90, id: 'kg90', unit: 'с человека' }],
  freeride: [byId.guide],
}

const childHandoff =
  'До начала занятия согласуйте точку встречи и взрослого, который заберёт ребёнка. В конце инструктор передаёт ребёнка родителю или согласованному взрослому.'
const rentalHelp =
  'Инструктор бесплатно помогает подобрать комплект по росту, весу и уровню катания. Сам прокат оплачивается отдельно.'

export const DIRECTIONS = [
  {
    id: 'snowboard',
    title: 'Индивидуальный сноуборд',
    tags: ['zero', 'riding'],
    level: 'Любой',
    tariffId: 'p90',
    beginnerScenario:
      'Подобрать стойку, освоить соскальзывание и остановку на канте.',
    ridingScenario: 'Связать повороты и разобрать смену канта с инструктором.',
  },
  {
    id: 'ski',
    title: 'Горные лыжи',
    tags: ['zero', 'riding'],
    level: 'Любой',
    tariffId: 'p90',
    beginnerScenario:
      'На учебном склоне научиться тормозить и менять направление.',
    ridingScenario:
      'Поработать над параллельными поворотами и контролем скорости.',
  },
  {
    id: 'group',
    title: 'Групповые уроки',
    tags: ['zero', 'riding'],
    level: 'Группа одного уровня',
    tariffId: 'g120',
    beginnerScenario:
      'Пройти первые упражнения в группе из 2–5 новичков на одном снаряде.',
    ridingScenario:
      'Разбирать технику поворота с участниками такого же уровня.',
  },
  {
    id: 'kids',
    title: 'Детские тренировки',
    tags: ['kids', 'zero', 'riding'],
    level: 'От первых шагов до уверенного спуска',
    tariffId: 'k90',
    beginnerScenario:
      'С пяти лет привыкать к снаряжению и осваивать остановку на пологом склоне.',
    ridingScenario:
      'Закреплять самостоятельные повороты в индивидуальном темпе или в детской группе.',
  },
  {
    id: 'freeride',
    title: 'Внетрассовое катание с гидом',
    tags: ['riding'],
    level: 'Опытный',
    tariffId: 'guide',
    beginnerScenario: 'Начните с урока на подготовленной трассе.',
    ridingScenario:
      'Обсудите с гидом опыт катания. Маршрут на день подбирают по подготовке, погоде и состоянию снега.',
  },
].map((direction) => ({
  ...direction,
  price: byId[direction.tariffId].price,
  unit: byId[direction.tariffId].unit,
  rentalAndSkiPass: school.extra + '.',
  childHandoff: direction.id === 'freeride' ? null : childHandoff,
}))

export const GEAR_3D = [
  {
    id: 'snowboard',
    name: 'Сноуборд',
    specs: {
      flex: 'Мягкая или средняя жёсткость для первых поворотов',
      profile: 'Рокер или гибридный прогиб',
    },
  },
  {
    id: 'skis',
    name: 'Горные лыжи',
    specs: {
      flex: 'Мягкая или средняя продольная жёсткость',
      profile: 'Кембер под ботинком, рокер в носке',
    },
  },
  {
    id: 'goggles',
    name: 'Горнолыжная маска',
    specs: {
      lens: 'Светлая линза для пасмурной погоды, затемнённая для яркого солнца',
      fit: 'Проверить посадку вместе со шлемом',
    },
  },
].map((model) => ({ ...model, rentalTip: rentalHelp }))

export const SCHOOL_STORY = `С ${school.since} года Almaty Snowboard School обучает взрослых и детей сноуборду и горным лыжам в Алматы. Сертифицированные инструкторы начинают с контроля скорости и остановки, затем переходят к связанным поворотам. Темп и склон подбирают под опыт ученика.`

export const trainers = [
  {
    id: 'board',
    title: 'Инструктор по сноуборду',
    sports: [sports[0]],
    kid: false,
    image: 'trainer-1',
    focus:
      'Индивидуальные уроки и занятия в мини-группе. Упражнения подбирают по уровню катания.',
  },
  {
    id: 'ski',
    title: 'Инструктор по горным лыжам',
    sports: [sports[1]],
    kid: false,
    image: 'trainer-2',
    focus:
      'От первых спусков до работы над техникой поворота на подготовленном склоне.',
  },
  {
    id: 'kids',
    title: 'Инструктор для детей от 5 лет',
    sports,
    kid: true,
    image: 'trainer-3',
    focus:
      'Сноуборд и горные лыжи. Полтора часа индивидуально или в группе, в спокойном темпе.',
  },
]
export const FAQ_ITEMS = [
  {
    question: 'Можно ли начать с нуля?',
    answer:
      'Да. На первом занятии инструктор поможет со снаряжением и покажет, как сохранять равновесие и останавливаться на учебном склоне.',
  },
  {
    question: 'Как формируется группа?',
    answer:
      'В мини-группе от 2 до 5 человек одного уровня. При записи сообщите, на чём катаетесь и что уже умеете.',
  },
  {
    question: 'Что взять с собой?',
    answer:
      'Возьмите тёплую непромокаемую одежду, перчатки, маску и воду. Шлем, ботинки и снаряд можно взять в прокате. ' +
      school.extra +
      '.',
  },
  {
    question:
      'С какого возраста берёте детей и как проходит встреча с родителями?',
    answer: 'С пяти лет. Занятие длится полтора часа. ' + childHandoff,
  },
  {
    question: 'Что происходит, если меняется погода?',
    answer:
      'Инструктор оценивает условия на курорте. Если проводить занятие опасно, школа согласует с вами изменение программы или перенос.',
  },
  {
    question: 'Когда запись считается подтверждённой?',
    answer: `После ответа школы, когда согласованы дата, время, курорт и место встречи. Уточнить детали можно по телефону или в WhatsApp: ${school.phone}.`,
  },
]
export const faq = FAQ_ITEMS.map(({ question, answer }) => [question, answer])

export const initialLesson = {
  mode: 'private',
  kid: false,
  sport: sports[0],
  level: levels[0],
  resort: resorts[0].name,
  tariff: 'p90',
}
export const modes = {
  private: 'Индивидуально',
  group: 'В мини-группе',
  freeride: 'Фрирайд с гидом',
}
const tenge = new Intl.NumberFormat('ru-RU')
export const money = (price) =>
  typeof price === 'number' ? tenge.format(price) + ' ₸' : 'Уточняется при записи'
export function optionsFor({ mode, kid }) {
  if (mode === 'freeride') return tariffs.freeride
  if (kid) return mode === 'group' ? tariffs.kidGroup : tariffs.kidPrivate
  return tariffs[mode]
}
export function chosenTariff(lesson) {
  const options = optionsFor(lesson)
  return options.find((rate) => rate.id === lesson.tariff) ?? options[0]
}
export function instructorFor(lesson) {
  if (lesson.mode === 'freeride') return 'Гид по фрирайду'
  return trainers.find(
    (t) => t.kid === lesson.kid && t.sports.includes(lesson.sport),
  ).title
}
