import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import {
  modes,
  sports,
  levels,
  resorts,
  optionsFor,
  instructorFor,
} from './src/data.js'
import { help, quote } from './src/lesson.js'

export async function handleBooking(request, response) {
  const reply = (status, payload) => {
    response.writeHead(status, {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    })
    response.end(JSON.stringify(payload))
  }
  if (request.method !== 'POST') return reply(405, { error: 'Требуется POST' })
  if (!request.headers['content-type']?.startsWith('application/json'))
    return reply(415, { error: 'Требуется JSON' })
  try {
    let raw = ''
    for await (const chunk of request) {
      raw += chunk
      if (Buffer.byteLength(raw) > 8192)
        return reply(413, { error: 'Слишком большая заявка' })
    }
    let data
    try {
      data = JSON.parse(raw)
    } catch {
      return reply(400, { error: 'Неверный формат заявки' })
    }
    const { name, phone, date, key, lesson } = data || {}
    const today = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Asia/Almaty',
    }).format(new Date())
    if (
      !/^[a-f0-9-]{36}$/.test(key) ||
      typeof name !== 'string' ||
      !name.trim() ||
      name.length > 100 ||
      typeof phone !== 'string' ||
      !/^[+\d ()-]{7,30}$/.test(phone) ||
      !/^\d{7,15}$/.test(phone.replace(/\D/g, '')) ||
      (date !== help &&
        (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
          date < today ||
          !Number.isFinite(Date.parse(date)) ||
          new Date(date).toISOString().slice(0, 10) !== date))
    )
      return reply(400, { error: 'Проверьте имя, телефон и дату' })
    if (
      !lesson ||
      !Object.hasOwn(modes, lesson.mode) ||
      typeof lesson.kid !== 'boolean' ||
      !sports.includes(lesson.sport) ||
      !levels.includes(lesson.level) ||
      (lesson.resort !== help &&
        !resorts.some((r) => r.name === lesson.resort)) ||
      (lesson.count !== undefined &&
        (!Number.isSafeInteger(lesson.count) ||
          lesson.count < 1 ||
          (lesson.mode === 'private' && lesson.count !== 1) ||
          (lesson.mode === 'group' && lesson.count < 2))) ||
      (lesson.mode === 'freeride' && (lesson.kid || lesson.level === levels[0]))
    )
      return reply(400, { error: 'Проверьте параметры занятия' })
    const rate = optionsFor(lesson).find((t) => t.id === lesson.tariff)
    if (!rate) return reply(400, { error: 'Выберите доступный тариф' })
    const number = 'AS-' + key.slice(0, 8).toUpperCase()
    const directory = resolve(process.env.BOOKINGS_DIR || '.local-bookings')
    await mkdir(directory, { recursive: true })
    const record = {
      number,
      created: new Date().toISOString(),
      name: name.trim(),
      phone,
      date,
      lesson,
      rate,
      total: quote(lesson),
      instructor: instructorFor(lesson),
    }
    try {
      await writeFile(
        resolve(directory, key + '.json'),
        JSON.stringify(record, null, 2),
        { flag: 'wx', mode: 0o600 },
      )
    } catch (error) {
      if (error.code !== 'EEXIST') throw error
    }
    reply(201, { number })
  } catch {
    reply(500, {
      error:
        'Не удалось сохранить заявку. Попробуйте ещё раз или напишите в WhatsApp.',
    })
  }
}

export function bookingApi() {
  function configure(server) {
    server.middlewares.use('/api/bookings', handleBooking)
  }
  return {
    name: 'school-bookings',
    configureServer: configure,
    configurePreviewServer: configure,
  }
}
