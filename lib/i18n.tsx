'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export type Lang = 'ru' | 'en'

// ── TRANSLATIONS — edit strings here ─────────────────────────────────────────
const translations = {
  ru: {
    nav: {
      services: 'Услуги',
      work: 'Работы',
      process: 'Процесс',
      pricing: 'Цены',
      team: 'Команда',
      contact: 'Контакты',
      cta: 'Связаться',
    },
    hero: {
      badge: 'Международная команда · 4 страны',
      title1: 'Цифровые решения',
      title2: 'без границ.',
      subtitle:
        'Разрабатываем сайты, автоматизируем процессы и строим сложные интеграции. Команда из Узбекистана, России, Грузии и Германии.',
      cta: 'Связаться с нами',
      whatsapp: 'WhatsApp',
      telegram: 'Telegram',
      stat1: 'Проектов сдано',
      stat2: 'Стран команды',
      stat3: 'Клиентов довольны',
      stat4: 'Лет опыта',
    },
    services: {
      badge: 'Услуги',
      title: 'Что мы делаем',
      subtitle: 'Полный цикл — от идеи до запуска и дальнейшего развития',
    },
    portfolio: {
      badge: 'Работы',
      title: 'Проекты, которые говорят сами за себя',
      subtitle: 'Реальные задачи, реальные результаты',
      all: 'Все',
      websites: 'Сайты',
      scripts: 'Автоматизация',
      fullcycle: 'Полный цикл',
      problem: 'Задача',
      solution: 'Решение',
      results: 'Результаты',
      tech: 'Технологии',
      viewLive: 'Открыть сайт',
      viewGithub: 'GitHub',
      close: 'Закрыть',
    },
    process: {
      badge: 'Процесс',
      title: 'Как мы работаем',
      subtitle: 'Шесть шагов от первого контакта до результата',
      steps: [
        {
          title: 'Списываемся',
          desc: 'Назначаем встречу и обсуждаем проект. Рассказываете о задаче — мы задаём правильные вопросы.',
        },
        {
          title: 'Брифинг и анализ',
          desc: 'Изучаем бизнес, конкурентов и аудиторию. Составляем детальное ТЗ с чёткими KPI и сроками.',
        },
        {
          title: 'Дизайн и прототипирование',
          desc: 'Создаём макеты в Figma и согласовываем каждый экран до начала разработки.',
        },
        {
          title: 'Разработка',
          desc: 'Работаем спринтами с еженедельными демо. Вы видите прогресс и можете давать обратную связь.',
        },
        {
          title: 'Тестирование и правки',
          desc: 'QA на реальных устройствах, нагрузочное тестирование, финальные правки по вашему фидбеку.',
        },
        {
          title: 'Запуск и поддержка',
          desc: 'Деплоим проект, настраиваем аналитику и мониторинг. Остаёмся рядом после запуска.',
        },
      ],
      ctaText: 'Готовы обсудить проект?',
      ctaBtn: 'Написать нам',
    },
    pricing: {
      badge: 'Цены',
      title: 'Прозрачные цены',
      subtitle:
        'Понятные стартовые цены. Точная стоимость определяется после обсуждения задачи — без скрытых платежей.',
      fromLabel: 'от',
      currency: '€',
      detailsBtn: 'Что входит',
      included: 'Что включено',
      close: 'Закрыть',
      customTitle: 'Сложный проект?',
      customDesc:
        'Корпоративные сайты, SaaS-платформы, сложные интеграции — рассчитываем индивидуально после обсуждения задачи.',
      customCta: 'Обсудить проект',
      popular: 'Популярно',
    },
    teamAbout: {
      aboutBadge: 'О нас',
      aboutTitle: 'Международная команда с пониманием рынка',
      aboutP1:
        'Jorabek — это команда специалистов из четырёх стран, объединённых одной целью: создавать цифровые продукты, которые реально работают и приносят результат.',
      aboutP2:
        'Разные часовые пояса, культуры и перспективы — наша сила. Кто-то из команды всегда онлайн, а понимание разных рынков позволяет нам находить нестандартные решения.',
      adv1Title: 'Покрытие 24/7',
      adv1Desc: 'Разные часовые пояса — кто-то из команды всегда онлайн и готов помочь',
      adv2Title: 'Глобальный взгляд',
      adv2Desc: 'Понимаем рынки от СНГ до Европы, находим решения для разных аудиторий',
      adv3Title: 'Прозрачный процесс',
      adv3Desc: 'Никаких сюрпризов: чёткие сроки, открытая коммуникация, регулярные обновления',
      mapTitle: 'Наша команда на карте',
      teamBadge: 'Команда',
      teamTitle: 'Люди, которые делают это',
      teamSubtitle: 'Небольшая, но сильная команда — каждый специалист на своём месте',
      timezoneLabel: 'Часовой пояс',
    },
    contact: {
      badge: 'Контакты',
      title: 'Давайте обсудим ваш проект',
      subtitle: 'Напишите нам — отвечаем в течение 2 часов в рабочее время',
      name: 'Ваше имя',
      email: 'Email адрес',
      message: 'Расскажите о задаче...',
      budgetLabel: 'Примерный бюджет',
      budgetOptions: ['До €500', '€500–€2K', '€2K–€10K', '€10K+'],
      submit: 'Отправить сообщение',
      submitting: 'Отправляем...',
      success: 'Сообщение получено! Ответим в течение 2 часов.',
      orContact: 'Или напишите напрямую',
    },
    footer: {
      description: 'Международное агентство веб-разработки и автоматизации.',
      rights: 'Все права защищены.',
      navLabel: 'Навигация',
      servicesLabel: 'Услуги',
      legalLabel: 'Правовое',
      privacy: 'Политика конфиденциальности',
      terms: 'Условия использования',
    },
  },

  en: {
    nav: {
      services: 'Services',
      work: 'Work',
      process: 'Process',
      pricing: 'Pricing',
      team: 'Team',
      contact: 'Contact',
      cta: 'Get in Touch',
    },
    hero: {
      badge: 'International Team · 4 Countries',
      title1: 'Digital Solutions',
      title2: 'Without Borders.',
      subtitle:
        'We build websites, automate workflows and craft complex integrations. Team from Uzbekistan, Russia, Georgia, and Germany.',
      cta: 'Get in Touch',
      whatsapp: 'WhatsApp',
      telegram: 'Telegram',
      stat1: 'Projects Delivered',
      stat2: 'Team Countries',
      stat3: 'Happy Clients',
      stat4: 'Years Experience',
    },
    services: {
      badge: 'Services',
      title: 'What We Do',
      subtitle: 'Full cycle — from idea to launch and beyond',
    },
    portfolio: {
      badge: 'Work',
      title: 'Projects that speak for themselves',
      subtitle: 'Real challenges, real results',
      all: 'All',
      websites: 'Websites',
      scripts: 'Automation',
      fullcycle: 'Full Cycle',
      problem: 'Challenge',
      solution: 'Solution',
      results: 'Results',
      tech: 'Tech Stack',
      viewLive: 'View Live',
      viewGithub: 'GitHub',
      close: 'Close',
    },
    process: {
      badge: 'Process',
      title: 'How We Work',
      subtitle: 'Six steps from first contact to result',
      steps: [
        {
          title: 'We Connect',
          desc: 'We schedule a call and discuss your project. You describe the task — we ask the right questions.',
        },
        {
          title: 'Brief & Analysis',
          desc: 'We research your business, competitors and audience. We prepare a detailed spec with clear KPIs and timelines.',
        },
        {
          title: 'Design & Prototype',
          desc: 'We create mockups in Figma and align on every screen before development begins.',
        },
        {
          title: 'Development',
          desc: 'We work in sprints with weekly demos. You see progress and can provide feedback throughout.',
        },
        {
          title: 'Testing & Revisions',
          desc: 'QA on real devices, load testing, final revisions based on your feedback.',
        },
        {
          title: 'Launch & Support',
          desc: 'We deploy the project, set up analytics and monitoring. We stay with you after launch.',
        },
      ],
      ctaText: 'Ready to discuss your project?',
      ctaBtn: 'Write to Us',
    },
    pricing: {
      badge: 'Pricing',
      title: 'Transparent Pricing',
      subtitle:
        'Clear starting prices. Exact cost is determined after discussing your project — no hidden fees.',
      fromLabel: 'from',
      currency: '€',
      detailsBtn: "What's included",
      included: "What's included",
      close: 'Close',
      customTitle: 'Complex project?',
      customDesc:
        'Corporate sites, SaaS platforms, complex integrations — we quote individually after discussing your needs.',
      customCta: 'Discuss Project',
      popular: 'Popular',
    },
    teamAbout: {
      aboutBadge: 'About Us',
      aboutTitle: 'International team with market understanding',
      aboutP1:
        'Jorabek is a team of specialists from four countries united by one goal: building digital products that actually work and deliver results.',
      aboutP2:
        'Different time zones, cultures and perspectives are our strength. Someone from the team is always online, and understanding different markets lets us find unconventional solutions.',
      adv1Title: '24/7 Coverage',
      adv1Desc: 'Different time zones — someone from the team is always online and ready to help',
      adv2Title: 'Global Perspective',
      adv2Desc: 'We understand markets from CIS to Europe and find solutions for different audiences',
      adv3Title: 'Transparent Process',
      adv3Desc: 'No surprises: clear timelines, open communication, regular updates',
      mapTitle: 'Our team on the map',
      teamBadge: 'Team',
      teamTitle: 'The people behind it',
      teamSubtitle: 'Small but strong — each specialist in their element',
      timezoneLabel: 'Timezone',
    },
    contact: {
      badge: 'Contact',
      title: "Let's discuss your project",
      subtitle: 'Write to us — we respond within 2 hours during business hours',
      name: 'Your name',
      email: 'Email address',
      message: 'Tell us about your project...',
      budgetLabel: 'Approximate budget',
      budgetOptions: ['Under €500', '€500–€2K', '€2K–€10K', '€10K+'],
      submit: 'Send Message',
      submitting: 'Sending...',
      success: "Message received! We'll reply within 2 hours.",
      orContact: 'Or reach out directly',
    },
    footer: {
      description: 'International web development and automation agency.',
      rights: 'All rights reserved.',
      navLabel: 'Navigation',
      servicesLabel: 'Services',
      legalLabel: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    },
  },
} as const

type Translations = typeof translations.ru

interface I18nContextType {
  lang: Lang
  t: Translations
  setLang: (lang: Lang) => void
}

const I18nContext = createContext<I18nContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ru')
  const t = translations[lang] as Translations
  return (
    <I18nContext.Provider value={{ lang, t, setLang }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider')
  return ctx
}
