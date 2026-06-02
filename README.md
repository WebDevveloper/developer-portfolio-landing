# Developer Portfolio Landing

Двухъязычный fullstack-лендинг разработчика с контактной формой, backend API, email-отправкой, тёмной темой и AI-помощником для подготовки заявки.

## Что реализовано

- адаптивный лендинг на React + TypeScript + Tailwind CSS;
- русский язык по умолчанию и переключение RU / EN;
- светлая и тёмная тема;
- секции о стеке, подходе к работе, проектах и контактах;
- контактная форма с состояниями loading / success / error;
- backend API на Node.js + Express;
- отправка письма владельцу сайта и копии пользователю;
- AI-интеграция через Mistral API: из сырого текста формируется более понятная заявка;
- реальные карточки проектов со ссылками на GitHub и скриншотами.

## Стек

### Client

- React
- TypeScript
- Vite
- Tailwind CSS
- lucide-react
- react-icons

### Server

- Node.js
- Express
- TypeScript
- Nodemailer
- Zod
- Mistral API

## Локальный запуск

### Client

```bash
cd client
npm install
npm run dev
```

Frontend будет доступен по адресу:

```txt
http://localhost:5173
```

### Server

```bash
cd server
npm install
npm run dev
```

Backend будет доступен по адресу:

```txt
http://localhost:3000
```

## Переменные окружения

Создайте `server/.env` на основе `server/.env.example`.

```env
PORT=3000
CLIENT_ORIGIN=http://localhost:5173

OWNER_EMAIL=owner@example.com

SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
SMTP_FROM="Portfolio Contact <no-reply@example.com>"

MISTRAL_API_KEY=your_mistral_key
MISTRAL_MODEL=mistral-small-latest
```

Если API URL отличается от `http://localhost:3000`, создайте `client/.env`:

```env
VITE_API_URL=http://localhost:3000
```

## API

### Health check

```http
GET /api/health
```

### Contact form

```http
POST /api/contact
```

### AI helper

```http
POST /api/ai/improve-message
```

## Как использовать AI в этом проекте

AI здесь не декоративный. Пользователь может быстро написать сырой комментарий, а AI-помощник на backend превращает его в более понятную и вежливую заявку. После этого текст можно подставить в контактную форму.

Это показывает полный путь:

```txt
frontend → backend → AI API → результат в интерфейсе
```
