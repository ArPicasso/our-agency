'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useI18n } from '@/lib/i18n'
import { scrollToSection } from '@/lib/utils'
import { cn } from '@/lib/utils'

export function Navbar() {
  const { t, lang, setLang } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: t.nav.services, id: 'services' },
    { label: t.nav.work, id: 'portfolio' },
    { label: t.nav.process, id: 'process' },
    { label: t.nav.pricing, id: 'pricing' },
    { label: t.nav.team, id: 'team' },
    { label: t.nav.contact, id: 'contact' },
  ]

  const handleNav = (id: string) => {
    setMobileOpen(false)
    setTimeout(() => scrollToSection(id), 100)
  }

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-background/85 backdrop-blur-2xl border-b border-border'
            : 'bg-transparent'
        )}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex h-18 items-center justify-between gap-8" style={{ height: '72px' }}>

            {/* Logo — left */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2.5 group flex-shrink-0"
            >
              <span className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center text-background font-bold text-sm font-heading shadow-[0_0_12px_rgba(0,229,255,0.35)] group-hover:shadow-[0_0_20px_rgba(0,229,255,0.5)] transition-shadow">
                J
              </span>
              <span className="font-heading font-semibold text-[17px] tracking-tight group-hover:text-accent transition-colors duration-200">
                Jorabek
              </span>
            </button>

            {/* Nav links — center */}
            <nav className="hidden lg:flex items-center gap-8">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className="text-[14px] text-muted hover:text-foreground transition-colors duration-200 relative group py-1"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </nav>

            {/* Right — lang + CTA */}
            <div className="flex items-center gap-3 flex-shrink-0">
              {/* Language toggle */}
              <div className="hidden sm:flex items-center rounded-full border border-border bg-elevated p-0.5 gap-0.5">
                {(['ru', 'en'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={cn(
                      'w-8 h-6 rounded-full text-[11px] font-semibold transition-all duration-200',
                      lang === l
                        ? 'bg-accent text-background'
                        : 'text-muted hover:text-foreground'
                    )}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* CTA button */}
              <button
                onClick={() => handleNav('contact')}
                className="hidden sm:inline-flex items-center h-10 px-5 rounded-full bg-accent text-background text-[13px] font-semibold hover:bg-accent-dim transition-all duration-200 shadow-[0_0_16px_rgba(0,229,255,0.25)] hover:shadow-[0_0_24px_rgba(0,229,255,0.4)] active:scale-95"
              >
                {t.nav.cta}
              </button>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="lg:hidden w-9 h-9 flex items-center justify-center text-muted hover:text-foreground transition-colors rounded-lg hover:bg-elevated"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-40 bg-background/96 backdrop-blur-2xl border-b border-border lg:hidden"
          >
            <nav className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-1">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className="text-left px-4 py-3.5 text-[15px] text-muted hover:text-foreground hover:bg-elevated rounded-xl transition-all"
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-4 pt-4 border-t border-border flex items-center gap-3">
                <div className="flex items-center rounded-full border border-border bg-elevated p-0.5 gap-0.5">
                  {(['ru', 'en'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      className={cn(
                        'w-9 h-7 rounded-full text-xs font-semibold transition-all',
                        lang === l ? 'bg-accent text-background' : 'text-muted'
                      )}
                    >
                      {l.toUpperCase()}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => handleNav('contact')}
                  className="flex-1 h-10 rounded-full bg-accent text-background text-sm font-semibold hover:bg-accent-dim transition-colors"
                >
                  {t.nav.cta}
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
