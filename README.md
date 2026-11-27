# SnowSchool

Сайт Almaty Snowboard School. Vite собирает интерфейс, а Node.js раздаёт сборку и принимает заявки через `POST /api/bookings`.

## Локальный запуск

```sh
npm ci
npm run dev
```

Для проверки production-режима выполните `npm run build` и `npm start`. Сервер слушает `PORT` (по умолчанию 10000), health check доступен по `/healthz`.

## Render

В [Render Dashboard](https://dashboard.render.com/) выберите **New → Blueprint** и подключите `Ha2Pal/SnowSchool`, ветку `main`. Render возьмёт команды сборки и запуска из `render.yaml`. Адрес сайта появится после первого успешного деплоя.

Blueprint использует бесплатный Web Service. На этом тарифе файлы заявок на сервере могут исчезнуть после перезапуска или деплоя. Копии в демо-журнале остаются в браузере посетителя. Для постоянного хранения на сервере нужен платный сервис с persistent disk и переменной `BOOKINGS_DIR`, указывающей на каталог внутри диска. JSON-файлы заявок хранятся вне публичного каталога `dist`. Отправка в WhatsApp доступна через кнопку подтверждения формы.
