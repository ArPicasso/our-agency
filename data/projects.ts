// ── EDIT PROJECTS HERE ───────────────────────────────────────────────────────
export type ProjectCategory = 'websites' | 'scripts' | 'fullcycle'

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  tagline: string
  description: string
  problem: string
  solution: string
  results: string[]
  tech: string[]
  gradient: string
  live?: string
  github?: string
}

export const projects: Project[] = [
  {
    id: 'nexcorp',
    title: 'NexCorp Logistics',
    category: 'websites',
    tagline: 'Корпоративный сайт для международной логистики',
    description:
      'Полная переработка digital-присутствия логистической компании с отслеживанием грузов в реальном времени.',
    problem:
      'Устаревший сайт 2015 года не справлялся с мобильным трафиком, не имел real-time функций, а конверсия была ниже 0.3%.',
    solution:
      'Разработали современный Next.js сайт с live-трекингом грузов, мультиязычной поддержкой и интеграцией с внутренней CRM.',
    results: ['+340% мобильных конверсий', '2.1s время загрузки (было 8s)', '+180% квалифицированных лидов', '99.9% SLA uptime'],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'WebSockets', 'Tailwind CSS', 'Vercel'],
    gradient: 'from-blue-500/20 to-cyan-500/20',
    live: 'https://example.com',
  },
  {
    id: 'styleshop',
    title: 'StyleShop E-Commerce',
    category: 'websites',
    tagline: 'Премиум e-commerce платформа для европейского fashion-бренда',
    description:
      'Полноценный интернет-магазин с AR-примеркой товаров, AI-рекомендациями и бесшовным checkout.',
    problem:
      'Fashion-бренд терял клиентов из-за медленного, неудобного сайта. Конверсия — 0.8%, высокий процент брошенных корзин.',
    solution:
      'Разработали e-commerce платформу с 3D-визуализацией продуктов, AI-рекомендациями и оптимизированным checkout на 3 шага.',
    results: ['+520% онлайн-выручки', 'Конверсия 4.2%', '-45% брошенных корзин', '€2.1M выручки в первом квартале'],
    tech: ['Next.js', 'Stripe', 'Prisma', 'PostgreSQL', 'Redis', 'Vercel', 'Three.js'],
    gradient: 'from-pink-500/20 to-purple-500/20',
    live: 'https://example.com',
  },
  {
    id: 'datapulse',
    title: 'DataPulse Analytics SaaS',
    category: 'websites',
    tagline: 'B2B аналитическая платформа с real-time дашбордами',
    description:
      'Масштабируемый мультитенантный SaaS для трекинга KPI, генерации отчётов и визуализации бизнес-данных.',
    problem:
      'Стартап нуждался в enterprise-платформе для работы с большими данными и кастомными дашбордами для корпоративных клиентов.',
    solution:
      'Спроектировали мультитенантный SaaS с кастомными дашбордами, real-time пайплайнами данных и white-label возможностями.',
    results: ['150+ enterprise-клиентов', '$1.2M ARR за 8 месяцев', 'SOC2 сертификация', '99.95% uptime'],
    tech: ['Next.js', 'FastAPI', 'ClickHouse', 'Kafka', 'D3.js', 'AWS', 'Kubernetes'],
    gradient: 'from-green-500/20 to-emerald-500/20',
  },
  {
    id: 'finlaunch',
    title: 'FinLaunch — Fintech Landing',
    category: 'websites',
    tagline: 'Конверсионный лендинг для немецкого fintech-стартапа',
    description:
      'Высококонверсионная посадочная страница для seed-раунда. После запуска привлекли $4M инвестиций.',
    problem:
      'Fintech-стартап готовился к seed-раунду и нуждался в лендинге, который впечатлит инвесторов и привлечёт первых пользователей.',
    solution:
      'Разработали performance-first лендинг с A/B-тестированием, анимированными демо, интеграцией pitch deck и формами захвата.',
    results: ['$4M seed-раунда привлечено', '12 000 регистраций за 48 часов', 'Конверсия 8.7%', 'Featured in TechCrunch'],
    tech: ['Next.js', 'Framer Motion', 'Vercel Analytics', 'Hotjar', 'Resend'],
    gradient: 'from-yellow-500/20 to-orange-500/20',
    live: 'https://example.com',
  },
  {
    id: 'tgcrm',
    title: 'Telegram CRM Bot',
    category: 'scripts',
    tagline: 'CRM-бот для управления 50 000+ клиентами прямо в Telegram',
    description:
      'Полноценная CRM-система в Telegram: заказы, лояльность, поддержка и интеграция с 1С.',
    problem:
      'Розничная сеть теряла клиентов из-за медленных ответов. Менеджеры тратили 6+ часов в день на ручную обработку заявок.',
    solution:
      'Создали Telegram-бота с полноценным CRM: управление заказами, программа лояльности, поддержка и двусторонняя интеграция с 1С.',
    results: ['50K+ активных пользователей', '-70% обращений в поддержку', '+90% скорость ответа', '€340K экономии в год'],
    tech: ['Python', 'Aiogram 3', 'PostgreSQL', 'Redis', '1С API', 'Docker', 'Celery'],
    gradient: 'from-cyan-500/20 to-blue-500/20',
  },
  {
    id: 'pricespy',
    title: 'PriceSpy Monitor',
    category: 'scripts',
    tagline: 'Автоматический мониторинг цен конкурентов на 50+ площадках',
    description:
      'Распределённый скрапер с instant-алертами в Telegram и аналитическим дашбордом.',
    problem:
      'E-commerce бизнес вручную мониторил конкурентов 4+ часа в день. Пропускали важные изменения цен.',
    solution:
      'Разработали распределённую систему мониторинга 50+ сайтов с детекцией изменений, алертами и сравнительной аналитикой.',
    results: ['+15% восстановленной маржи', '500+ SKU под мониторингом', 'Обновление каждые 5 минут', 'ROI за 3 недели'],
    tech: ['Python', 'Scrapy', 'PostgreSQL', 'Redis', 'Celery', 'Telegram Bot API', 'Docker'],
    gradient: 'from-violet-500/20 to-indigo-500/20',
  },
  {
    id: 'autoreport',
    title: 'AutoReport Finance',
    category: 'scripts',
    tagline: 'Автоматизация финансовой отчётности из 8 источников данных',
    description:
      'Пайплайн, который заменил 20 часов ручной работы финансового отдела в неделю.',
    problem:
      'Финансовый отдел тратил 20+ часов в неделю на сбор данных из 8 источников и составление PDF/Excel отчётов.',
    solution:
      'Создали автоматизированный пайплайн: сбор данных, генерация отчётов, рассылка по расписанию через email и Telegram.',
    results: ['20 часов/неделю сэкономлено', '100% точность данных', '8 источников интегрировано', '€95K экономии в год'],
    tech: ['Python', 'Pandas', 'SQLAlchemy', 'Celery', 'Redis', 'Jinja2', 'SMTP'],
    gradient: 'from-teal-500/20 to-cyan-500/20',
  },
  {
    id: 'dealflow',
    title: 'DealFlow Automation',
    category: 'fullcycle',
    tagline: 'Полная автоматизация воронки продаж: от лида до подписания договора',
    description:
      'End-to-end автоматизация продаж: Tilda → CRM → DocuSign → Slack → онбординг.',
    problem:
      'Лиды были разбросаны по 5 инструментам, ничего не автоматизировано. Отдел терял 40% сделок из-за медленной обработки.',
    solution:
      'Выстроили полный автоматический пайплайн: захват лида → квалификация → CRM → договор → подпись → онбординг.',
    results: ['+60% закрытых сделок', '-40% длина цикла продаж', '0 потерянных лидов', '200+ сделок автоматизировано'],
    tech: ['Python', 'FastAPI', 'Bitrix24 API', 'DocuSign API', 'Slack API', 'PostgreSQL', 'Docker'],
    gradient: 'from-rose-500/20 to-pink-500/20',
    live: 'https://example.com',
  },
]
