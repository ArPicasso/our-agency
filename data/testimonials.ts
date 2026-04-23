// ── EDIT TESTIMONIALS HERE ────────────────────────────────────────────────────
export type Testimonial = {
  id: string
  name: string
  role: string
  company: string
  flag: string
  text: string
  result: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Marcus Schneider',
    role: 'CEO',
    company: 'NexCorp Logistics GmbH',
    flag: '🇩🇪',
    text: 'Jorabek полностью изменил наше цифровое присутствие. Новый сайт принёс больше лидов за первый месяц, чем за весь предыдущий год. Исключительное качество и скорость.',
    result: '+340% лидов в первый месяц',
  },
  {
    id: '2',
    name: 'Sofia Marinova',
    role: 'Marketing Director',
    company: 'StyleShop International',
    flag: '🇧🇬',
    text: 'Они сдали e-commerce платформу мирового класса в срок и в рамках бюджета. Международное видение команды помогло нам избежать культурных ошибок на нескольких рынках.',
    result: '€2.1M выручки в первом квартале',
  },
  {
    id: '3',
    name: 'Ahmed Al-Rashid',
    role: 'CTO',
    company: 'DataPulse Inc.',
    flag: '🇦🇪',
    text: 'Техническая архитектура, которую они спроектировали, очень надёжна. Мы масштабировались с 0 до 150 enterprise-клиентов без единого серьёзного инцидента. Настоящие профессионалы.',
    result: '$1.2M ARR за 8 месяцев',
  },
  {
    id: '4',
    name: 'Irina Petrova',
    role: 'Operations Manager',
    company: 'RetailChain Group',
    flag: '🇷🇺',
    text: 'Наш Telegram-бот теперь обслуживает 50 000 клиентов. Нагрузка на поддержку упала на 70%. Команда идеально поняла наши сложные требования по интеграции с 1С.',
    result: '€340K экономии в год',
  },
  {
    id: '5',
    name: 'Thomas Bergmann',
    role: 'Founder',
    company: 'FinLaunch Technologies',
    flag: '🇩🇪',
    text: 'Мы привлекли $4M seed-раунд во многом благодаря лендингу от Jorabek. Инвесторов впечатлило. За 48 часов зарегистрировалось 12 000 пользователей.',
    result: '$4M seed-раунда привлечено',
  },
  {
    id: '6',
    name: 'Ana Čović',
    role: 'Head of Sales',
    company: 'DealFlow Systems',
    flag: '🇭🇷',
    text: 'Автоматизация продаж полностью изменила наш бизнес. Ноль потерянных лидов, показатель закрытия вырос на 60%, и команда фокусируется на отношениях, а не на рутине.',
    result: '+60% закрытых сделок',
  },
]
