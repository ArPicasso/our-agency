// ── EDIT TEAM MEMBERS HERE ───────────────────────────────────────────────────
export type TeamMember = {
  id: string
  name: string
  roleRu: string
  roleEn: string
  bioRu: string
  bioEn: string
  country: string
  countryEn: string
  flag: string
  timezone: string
  utcOffset: string
  gradient: string
  linkedin?: string
}

export const team: TeamMember[] = [
  {
    id: 'jurabek',
    name: 'Джурабек Бобоев',
    roleRu: 'Специалист по связям',
    roleEn: 'Communications Specialist',
    bioRu: 'Выстраивает коммуникацию с клиентами, координирует команду и обеспечивает прозрачность на каждом этапе.',
    bioEn: 'Builds client communication, coordinates the team and ensures transparency at every stage.',
    country: 'Узбекистан',
    countryEn: 'Uzbekistan',
    flag: '🇺🇿',
    timezone: 'Ташкент',
    utcOffset: 'UTC+5',
    gradient: 'from-cyan-500 to-blue-600',
    linkedin: '#',
  },
  {
    id: 'aniskhon',
    name: 'Анисхон Алишеров',
    roleRu: 'Менеджер проектов',
    roleEn: 'Project Manager',
    bioRu: 'Управляет проектами от брифа до запуска. Следит за сроками, качеством и удовлетворённостью клиентов.',
    bioEn: 'Manages projects from brief to launch. Oversees deadlines, quality, and client satisfaction.',
    country: 'Узбекистан',
    countryEn: 'Uzbekistan',
    flag: '🇺🇿',
    timezone: 'Ташкент',
    utcOffset: 'UTC+5',
    gradient: 'from-violet-500 to-purple-600',
    linkedin: '#',
  },
  {
    id: 'davit',
    name: 'Davit Chachiashvili',
    roleRu: 'Технический специалист',
    roleEn: 'Technical Specialist',
    bioRu: 'Решает нестандартные технические задачи, настраивает инфраструктуру и обеспечивает надёжность систем.',
    bioEn: 'Solves non-standard technical tasks, configures infrastructure and ensures system reliability.',
    country: 'Грузия',
    countryEn: 'Georgia',
    flag: '🇬🇪',
    timezone: 'Тбилиси',
    utcOffset: 'UTC+4',
    gradient: 'from-emerald-500 to-teal-600',
    linkedin: '#',
  },
  {
    id: 'pavel',
    name: 'Колчаков Павел',
    roleRu: 'Разработчик',
    roleEn: 'Developer',
    bioRu: 'Full-stack разработчик с опытом в веб-приложениях, автоматизации и интеграциях. Пишет чистый, производительный код.',
    bioEn: 'Full-stack developer with experience in web apps, automation and integrations. Writes clean, performant code.',
    country: 'Россия',
    countryEn: 'Russia',
    flag: '🇷🇺',
    timezone: 'Москва',
    utcOffset: 'UTC+3',
    gradient: 'from-rose-500 to-red-600',
    linkedin: '#',
  },
  {
    id: 'lukas',
    name: 'Lukas Weber',
    roleRu: 'Backend-разработчик',
    roleEn: 'Backend Developer',
    bioRu: 'Специализируется на высоконагруженных системах, API-архитектуре и облачной инфраструктуре.',
    bioEn: 'Specializes in high-load systems, API architecture and cloud infrastructure.',
    country: 'Германия',
    countryEn: 'Germany',
    flag: '🇩🇪',
    timezone: 'Берлин',
    utcOffset: 'UTC+1',
    gradient: 'from-amber-500 to-orange-600',
    linkedin: '#',
  },
]
