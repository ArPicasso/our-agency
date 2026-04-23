'use client'

import { useI18n } from '@/lib/i18n'
import { scrollToSection } from '@/lib/utils'

const navLinks = [
  { labelRu: 'Услуги', labelEn: 'Services', id: 'services' },
  { labelRu: 'Работы', labelEn: 'Work', id: 'portfolio' },
  { labelRu: 'Процесс', labelEn: 'Process', id: 'process' },
  { labelRu: 'Цены', labelEn: 'Pricing', id: 'pricing' },
  { labelRu: 'Команда', labelEn: 'Team', id: 'team' },
  { labelRu: 'Контакты', labelEn: 'Contact', id: 'contact' },
]

const serviceLinks = [
  { ru: 'Веб-разработка', en: 'Web Development' },
  { ru: 'Скрипты и автоматизация', en: 'Scripts & Automation' },
  { ru: 'Интеграции и бэкенд', en: 'Integrations & Backend' },
  { ru: 'Поддержка и развитие', en: 'Support & Growth' },
]

export function Footer() {
  const { t, lang } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-border">
      <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 mb-4 group"
            >
              <span className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center text-background font-bold text-sm shadow-[0_0_10px_rgba(0,229,255,0.3)] group-hover:shadow-[0_0_16px_rgba(0,229,255,0.4)] transition-shadow">
                J
              </span>
              <span className="font-heading font-semibold text-[17px]">Jorabek</span>
            </button>
            <p className="text-muted text-sm leading-relaxed max-w-[175px]">
              {t.footer.description}
            </p>
            <div className="flex gap-1.5 mt-4">
              {['🇺🇿', '🇷🇺', '🇬🇪', '🇩🇪'].map((f) => (
                <span key={f} className="text-lg">{f}</span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-muted mb-4">
              {t.footer.navLabel}
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {lang === 'ru' ? link.labelRu : link.labelEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-muted mb-4">
              {t.footer.servicesLabel}
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s.ru}>
                  <span className="text-sm text-muted">{lang === 'ru' ? s.ru : s.en}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-muted mb-4">
              {t.footer.legalLabel}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="text-sm text-muted hover:text-foreground transition-colors">
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted hover:text-foreground transition-colors">
                  {t.footer.terms}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted">
            © {year} Jorabek Agency. {t.footer.rights}
          </p>
          <p className="text-xs text-muted">
            Made with <span className="text-accent">♥</span> across 4 countries
          </p>
        </div>
      </div>
    </footer>
  )
}
