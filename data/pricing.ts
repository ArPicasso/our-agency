// ── EDIT PRICING HERE ─────────────────────────────────────────────────────────
export type PricingPlan = {
  id: string
  icon: string
  titleRu: string
  titleEn: string
  price: string       // e.g. "75"
  currency: string    // e.g. "€"
  descRu: string
  descEn: string
  featuresRu: string[]
  featuresEn: string[]
  popular?: boolean
}

export const pricingPlans: PricingPlan[] = [
  {
    id: 'landing',
    icon: 'Layout',
    titleRu: 'Лендинг / Сайт-визитка',
    titleEn: 'Landing Page / Business Site',
    price: '75',
    currency: '€',
    descRu: 'Быстрый, красивый и конверсионный сайт для вашего бизнеса или продукта.',
    descEn: 'A fast, beautiful and converting site for your business or product.',
    featuresRu: [
      'Дизайн в Figma (до 5 экранов)',
      'Разработка на Next.js / React',
      'Адаптивная вёрстка (Mobile + Desktop)',
      'SEO-оптимизация и мета-теги',
      'Интеграция формы обратной связи',
      'Деплой на Vercel / Netlify',
      'Базовая аналитика (GA4)',
      '2 недели поддержки после запуска',
    ],
    featuresEn: [
      'Figma design (up to 5 screens)',
      'Next.js / React development',
      'Responsive layout (Mobile + Desktop)',
      'SEO optimization and meta tags',
      'Contact form integration',
      'Deployment to Vercel / Netlify',
      'Basic analytics (GA4)',
      '2 weeks of support after launch',
    ],
  },
  {
    id: 'automation',
    icon: 'Zap',
    titleRu: 'Скрипты и автоматизация',
    titleEn: 'Scripts & Automation',
    price: '40',
    currency: '€',
    descRu: 'Автоматизируем ручной труд: боты, парсеры, интеграции, авто-отчёты.',
    descEn: 'We automate manual work: bots, scrapers, integrations, auto-reports.',
    popular: true,
    featuresRu: [
      'Анализ задачи и подготовка ТЗ',
      'Разработка скрипта / бота / пайплайна',
      'Тестирование и отладка',
      'Интеграция с вашими системами',
      'Документация по использованию',
      'Деплой и запуск',
      '1 неделя поддержки после сдачи',
    ],
    featuresEn: [
      'Task analysis and specification',
      'Script / bot / pipeline development',
      'Testing and debugging',
      'Integration with your systems',
      'Usage documentation',
      'Deployment and launch',
      '1 week of support after delivery',
    ],
  },
]
