// ── EDIT SERVICES HERE ────────────────────────────────────────────────────────
export type Service = {
  id: string
  icon: string
  titleRu: string
  titleEn: string
  descRu: string
  descEn: string
  features: string[]
}

export const services: Service[] = [
  {
    id: 'webdev',
    icon: 'Monitor',
    titleRu: 'Веб-разработка',
    titleEn: 'Web Development',
    descRu: 'Корпоративные сайты, лендинги, SaaS-платформы и веб-приложения любой сложности. Быстро, красиво, с результатом.',
    descEn: 'Corporate sites, landing pages, SaaS platforms and web apps of any complexity. Fast, beautiful, with results.',
    features: ['Next.js / React', 'Mobile-first', 'SEO-оптимизация', 'CMS интеграция', 'A/B тестирование'],
  },
  {
    id: 'automation',
    icon: 'Zap',
    titleRu: 'Скрипты и автоматизация',
    titleEn: 'Scripts & Automation',
    descRu: 'Автоматизируем рутину: парсеры, Telegram-боты, пайплайны данных, автоотчёты. Освобождаем ваше время.',
    descEn: 'We automate routine: scrapers, Telegram bots, data pipelines, auto-reports. We free up your time.',
    features: ['Telegram / WhatsApp боты', 'Веб-скрапинг', 'Авто-отчёты', 'Workflow автоматизация', 'RPA решения'],
  },
  {
    id: 'integrations',
    icon: 'GitMerge',
    titleRu: 'Интеграции и бэкенд',
    titleEn: 'Integrations & Backend',
    descRu: 'Связываем ваши системы воедино. CRM, ERP, платёжные системы, сторонние API — всё в одной экосистеме.',
    descEn: 'We connect your systems. CRM, ERP, payments, third-party APIs — all in one ecosystem.',
    features: ['REST / GraphQL APIs', 'CRM / ERP', 'Платёжные системы', 'Микросервисы', 'Message Queues'],
  },
  {
    id: 'support',
    icon: 'Shield',
    titleRu: 'Поддержка и развитие',
    titleEn: 'Support & Growth',
    descRu: 'После запуска не бросаем. Мониторинг, обновления, новые фичи — растём вместе с вашим бизнесом.',
    descEn: 'We don\'t disappear after launch. Monitoring, updates, new features — we grow with your business.',
    features: ['24/7 мониторинг', 'Регулярные обновления', 'Масштабирование', 'Security аудит', 'Консалтинг'],
  },
]
