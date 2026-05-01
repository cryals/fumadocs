# AL-S Docs

Личная страница и документация услуг AL-S: сайты, боты, приложения, серверы,
вики, Docker-сервисы и IT-инфраструктура для проектов.

## Локальный запуск

```bash
npm install
npm run dev
```

Сайт откроется на `http://localhost:3000`.

## Проверки

```bash
npm run lint
npm run types:check
npm run build
```

## Публикация на Vercel

1. Импортировать репозиторий в Vercel.
2. Framework Preset: `Next.js`.
3. Install Command: `npm install`.
4. Build Command: `npm run build`.
5. Output Directory оставить пустым.
6. После привязки домена добавить переменную окружения:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

Без этой переменной Vercel будет использовать свой `VERCEL_URL`.

## Структура

- `src/app/(home)/page.tsx` — главная страница.
- `content/docs/index.mdx` — текстовая версия страницы в документации.
- `src/lib/shared.ts` — общее название сайта и пути.
- `source.config.ts` — настройка Fumadocs MDX.
