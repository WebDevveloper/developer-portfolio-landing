import type { Language } from "../types/i18n";

export const translations = {
  ru: {
    nav: {
      about: "Обо мне",
      workflow: "Подход",
      projects: "Проекты",
      ai: "AI",
      contact: "Контакты",
    },
    header: {
      role: "Frontend / Backend / Fullstack",
      contact: "Связаться",
    },
    hero: {
      badge: "Открыт к frontend, backend и fullstack-задачам",
      titleStart: "Разрабатываю чистые интерфейсы, backend API и практичные",
      titleAccent: "fullstack-сценарии.",
      description:
        "Работаю с React, TypeScript, Node.js и API-интеграциями. Использую AI-инструменты для исследования, прототипирования и отладки, но финальные решения, архитектуру и проверку оставляю за собой.",
      primaryCta: "Связаться",
      secondaryCta: "Смотреть проекты",
      cards: [
        ["Frontend", "Адаптивный UI, аккуратная вёрстка и понятные состояния."],
        ["Backend", "API, валидация, работа с данными и интеграции."],
        ["Fullstack", "Связка интерфейса, сервера и результата для пользователя."],
      ],
      workflowTitle: "AI в рабочем процессе",
      workflowSubtitle: "Быстрее исследовать, но проверять вручную",
      workflowBadge: "Проверено вручную",
      workflowItems: [
        ["Требования", "Уточнение задачи, ожиданий и edge cases"],
        ["План", "Поиск вариантов решения и примеров"],
        ["Реализация", "UI, API, обработка состояний и структура кода"],
        ["Проверка", "Рефакторинг, ручная проверка, README"],
      ],
      ruleTitle: "Моя позиция по AI",
      ruleText:
        "AI полезен как ускоритель, но не заменяет понимание кода. Я использую его для черновиков, вариантов решений и отладки, а итоговый результат всегда проверяю вручную.",
      explainable: "Понятный код, а не магический copy-paste",
    },
    stack: {
      eyebrow: "Стек и фокус",
      title: "Frontend, backend и практичные API-сценарии.",
      description:
        "Мне важно показывать не только красивую страницу, но и полный путь пользователя: форма, запрос, backend-валидация, email, ошибка или успешный результат.",
      titles: {
        frontend: "Frontend",
        backend: "Backend",
        workflow: "Рабочий процесс",
        focus: "Текущий фокус",
      },
    },
    workflow: {
      eyebrow: "Как я работаю",
      title: "От задачи до работающего продукта.",
      description:
        "Цель не только в том, чтобы сделать красивый интерфейс, но и в том, чтобы довести сценарий до стабильного и понятного результата.",
    },
    projects: {
      eyebrow: "Проекты",
      title: "Реальные и учебные проекты, которые показывают end-to-end подход.",
      description:
        "Я оставил только то, что действительно существует или честно описывает текущую работу. Без выдуманных live demo.",
      items: [
        {
          title: "Family Fitness Trainer",
          description:
            "Семейное фитнес-приложение с ролями parent / child / admin, JWT-авторизацией, каталогом упражнений, 30-дневными программами и MySQL-базой.",
          label: "React + Express + MySQL",
          githubLabel: "GitHub проекта",
          liveLabel: "Демо скоро",
        },
        {
          title: "AI Chat Application",
          description:
            "Fullstack-приложение с React, Express, Mistral API, историей чатов, голосовым вводом, loading/error состояниями и localStorage.",
          label: "Mistral AI Chat",
          githubLabel: "GitHub проекта",
          liveLabel: "Демо скоро",
        },
        {
          title: "Portfolio Landing",
          description:
            "Этот тестовый проект: TypeScript, Tailwind, contact API, email-отправка, AI-помощник, тёмная тема и переключение языков.",
          label: "Contact API flow",
          githubLabel: "GitHub проекта",
          liveLabel: "Демо скоро",
        },
      ],
    },
    ai: {
      eyebrow: "AI-интеграция",
      title: "AI-ассистент заявки, а не декоративный чат.",
      description:
        "Посетитель может написать сырой комментарий, а AI помогает превратить его в понятное описание задачи. Это демонстрирует цепочку frontend → backend → AI API → результат в интерфейсе.",
      draftLabel: "Черновик заявки",
      resultLabel: "Структурированная версия",
      improve: "Улучшить с AI",
      improving: "Улучшаю...",
      useText: "Вставить в форму",
      placeholderResult: "Здесь появится более понятная и вежливая версия сообщения.",
      defaultDraft:
        "Нужен сайт с личным кабинетом, dashboard и отчетами. Дедлайн примерно месяц. Хочу понять сроки и стоимость.",
    },
    contact: {
      eyebrow: "Контакты",
      title: "Расскажите о задаче или вакансии.",
      description:
        "Форма отправляет письмо владельцу сайта и копию пользователю. На frontend отображаются loading, success и error состояния.",
      name: "Имя",
      phone: "Телефон",
      email: "Email",
      comment: "Комментарий",
      namePlaceholder: "Ваше имя",
      phonePlaceholder: "+7 999 123 45 67",
      emailPlaceholder: "you@example.com",
      commentPlaceholder: "Опишите проект, требования, сроки или вакансию...",
      send: "Отправить сообщение",
      sending: "Отправляю...",
      whatHappens: "Что происходит после отправки?",
      steps: [
        ["Backend валидирует поля", "Проверяются обязательные поля и формат email."],
        ["Владелец получает письмо", "Заявка приходит на email, указанный в .env."],
        ["Пользователь получает копию", "Отправляется подтверждение с текстом сообщения."],
        ["Интерфейс показывает статус", "Пользователь видит success или error состояние."],
      ],
      direct: "Прямые контакты",
    },
    footer: {
      text: "Сделано на React, TypeScript, Tailwind CSS, Express и Node.js.",
      note: "Frontend · Backend · Fullstack · AI-assisted workflow",
    },
  },
  en: {
    nav: {
      about: "About",
      workflow: "Workflow",
      projects: "Projects",
      ai: "AI",
      contact: "Contact",
    },
    header: {
      role: "Frontend / Backend / Fullstack",
      contact: "Contact",
    },
    hero: {
      badge: "Open to frontend, backend and fullstack tasks",
      titleStart: "I build clean interfaces, backend APIs and practical",
      titleAccent: "fullstack flows.",
      description:
        "I work with React, TypeScript, Node.js and API integrations. I use AI tools for research, prototyping and debugging, while keeping final decisions, architecture and review under human control.",
      primaryCta: "Contact me",
      secondaryCta: "View projects",
      cards: [
        ["Frontend", "Responsive UI, polished layout and clear states."],
        ["Backend", "APIs, validation, data flows and integrations."],
        ["Fullstack", "Connecting interface, server and final user result."],
      ],
      workflowTitle: "AI in the workflow",
      workflowSubtitle: "Research faster, review manually",
      workflowBadge: "Human reviewed",
      workflowItems: [
        ["Requirements", "Clarify the task, expectations and edge cases"],
        ["Plan", "Research solution options and examples"],
        ["Build", "UI, API, state handling and code structure"],
        ["Review", "Refactor, manually test and document"],
      ],
      ruleTitle: "My position on AI",
      ruleText:
        "AI is useful as an accelerator, but it does not replace understanding. I use it for drafts, solution options and debugging, then manually review the final result.",
      explainable: "Explainable code, not copy-paste magic",
    },
    stack: {
      eyebrow: "Stack & focus",
      title: "Frontend, backend and practical API flows.",
      description:
        "I try to show not just a good-looking page, but the full user path: form, request, backend validation, email, error or successful result.",
      titles: {
        frontend: "Frontend",
        backend: "Backend",
        workflow: "Workflow",
        focus: "Current focus",
      },
    },
    workflow: {
      eyebrow: "How I work",
      title: "From task to working product flow.",
      description:
        "The goal is not only to make the UI look good, but to make the whole scenario reliable and understandable.",
    },
    projects: {
      eyebrow: "Projects",
      title: "Real and educational projects that show an end-to-end approach.",
      description:
        "I included only projects that exist or honestly describe current work. No fake live demos.",
      items: [
        {
          title: "Family Fitness Trainer",
          description:
            "A family fitness app with parent / child / admin roles, JWT auth, exercise catalog, 30-day programs and MySQL database.",
          label: "React + Express + MySQL",
          githubLabel: "Project GitHub",
          liveLabel: "Demo soon",
        },
        {
          title: "AI Chat Application",
          description:
            "A fullstack app with React, Express, Mistral API, chat history, voice input, loading/error states and localStorage.",
          label: "Mistral AI Chat",
          githubLabel: "Project GitHub",
          liveLabel: "Demo soon",
        },
        {
          title: "Portfolio Landing",
          description:
            "This test task project: TypeScript, Tailwind, contact API, email delivery, AI helper, dark theme and language switch.",
          label: "Contact API flow",
          githubLabel: "Project GitHub",
          liveLabel: "Demo soon",
        },
      ],
    },
    ai: {
      eyebrow: "AI integration",
      title: "AI request assistant, not a decorative chatbot.",
      description:
        "A visitor can write a rough comment, and AI helps turn it into a clear task description. This demonstrates the frontend → backend → AI API → UI result flow.",
      draftLabel: "Draft request",
      resultLabel: "Structured version",
      improve: "Improve with AI",
      improving: "Improving...",
      useText: "Use this text",
      placeholderResult: "A clearer and more polite message will appear here.",
      defaultDraft:
        "I need a website with account area, dashboard and reports. Deadline is about one month. I want to understand timeline and cost.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Tell me about the task or role.",
      description:
        "The form sends an email to the site owner and a copy to the user. The frontend shows loading, success and error states.",
      name: "Name",
      phone: "Phone",
      email: "Email",
      comment: "Comment",
      namePlaceholder: "Your name",
      phonePlaceholder: "+1 555 123 4567",
      emailPlaceholder: "you@example.com",
      commentPlaceholder: "Describe the project, requirements, timeline or role...",
      send: "Send message",
      sending: "Sending...",
      whatHappens: "What happens after submit?",
      steps: [
        ["Backend validates fields", "Required fields and email format are checked."],
        ["Owner receives email", "The request is delivered to the email from .env."],
        ["User receives copy", "A confirmation copy with the message is sent."],
        ["UI shows status", "The user sees success or error state."],
      ],
      direct: "Direct contacts",
    },
    footer: {
      text: "Built with React, TypeScript, Tailwind CSS, Express and Node.js.",
      note: "Frontend · Backend · Fullstack · AI-assisted workflow",
    },
  },
} satisfies Record<Language, typeof translations.ru>;
