# Chat GPT Full-Stack приложение

Современный чат с интеграцией OpenAI GPT, голосовым вводом и сохранением истории сообщений.

## Стек технологий

**Frontend:**
- React 19.0.0 + TypeScript 5.7
- Vite 6.0.7
- Tailwind CSS v4.2
- Web Speech API (голосовой ввод)
- Кастомные хуки
- Динамическая система иконок
- Алиасы путей (@/)

**Backend:**
- Node.js + Express 5.0.1 + TypeScript 5.7
- OpenAI API (gpt-4o-mini)
- Zod 3.25 для валидации
- Express Rate Limit
- CORS

**Инфраструктура:**
- Docker + docker-compose
- PostgreSQL 16 (готов к использованию в будущем)

## Быстрый старт

### Через Docker (рекомендуется)

```bash
# Клонируем репозиторий
git clone <repository-url>
cd chat-gpt-fullstack

# Настраиваем окружение для бэкенда
cd backend
cp .env.example .env
# Открываем .env и добавляем свой OPENAI_API_KEY
cd ..

# Запускаем все сервисы
docker-compose up

# Открываем в браузере
# Frontend: http://localhost:5173
# Backend: http://localhost:3000
# PostgreSQL: localhost:5432
```

### Локальная разработка

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Открываем .env и добавляем свой OPENAI_API_KEY
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Доступ:**
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

## Переменные окружения

Скопируйте `.env.example` и настройте:

**Backend (.env):**
- `PORT` - порт сервера (по умолчанию: 3000)
- `NODE_ENV` - окружение (development/production)
- `FRONTEND_URL` - URL фронтенда для CORS (по умолчанию: http://localhost:5173)
- `OPENAI_API_KEY` - API ключ OpenAI (обязательно) - получить можно тут: https://platform.openai.com/api-keys
- `OPENAI_MODEL` - модель для использования (по умолчанию: gpt-4o-mini)

**Frontend (.env):**
- Не требуется - API запросы идут через относительные пути (/api)

## API эндпоинты

- `GET /api/health` - проверка работоспособности
  - Ответ: `{ "status": "ok", "timestamp": "ISO-8601" }`
- `POST /api/chat` - отправка сообщения AI (лимит: 10/мин на IP)
  - Запрос: `{ "message": "string" }` (1-1000 символов)
  - Ответ: `{ "answer": "string" }`
  - Ошибки: 400 (валидация), 429 (превышен лимит), 500 (ошибка сервера)

