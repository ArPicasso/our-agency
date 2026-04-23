'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Send } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/lib/i18n'
import { scrollToSection } from '@/lib/utils'

const stats = ['stat1', 'stat2', 'stat3', 'stat4'] as const
const statValues = ['60+', '4', '98%', '8+']

// ── DIRECT LINKS — change here ────────────────────────────────────────────────
const WHATSAPP_URL = 'https://wa.me/998901234567'
const TELEGRAM_URL = 'https://t.me/jorabek_agency'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

export function Hero() {
  const { t } = useI18n()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[72px]">
      {/* Backgrounds */}
      <div className="absolute inset-0 dot-grid opacity-50" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-accent/4 filter blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent/5 blob" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/4 blob" style={{ animationDelay: '3s' }} />
      <div className="absolute inset-0 bg-gradient-radial from-transparent to-background pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-10 text-center">
        <motion.div variants={container} initial="hidden" animate="show">

          {/* Badge */}
          <motion.div variants={item} className="flex justify-center mb-8">
            <Badge variant="accent" className="px-4 py-1.5 text-xs tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              {t.hero.badge}
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl lg:text-[82px] leading-[1.04] tracking-tight mb-6"
          >
            {t.hero.title1}
            <br />
            <span className="gradient-text text-glow">{t.hero.title2}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className="text-muted text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* Primary CTA */}
          <motion.div variants={item} className="flex flex-col items-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 h-13 px-8 rounded-full bg-accent text-background text-[15px] font-semibold hover:bg-accent-dim transition-all duration-200 shadow-[0_0_24px_rgba(0,229,255,0.3)] hover:shadow-[0_0_36px_rgba(0,229,255,0.45)] active:scale-95"
              style={{ height: '52px' }}
            >
              {t.hero.cta}
            </button>

            {/* Messenger quick links */}
            <div className="flex items-center gap-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full glass text-muted hover:text-foreground hover:border-border-strong transition-all text-sm group"
              >
                <MessageCircle size={15} className="text-green-400 group-hover:scale-110 transition-transform" />
                {t.hero.whatsapp}
              </a>
              <span className="text-border-strong text-xs">·</span>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-full glass text-muted hover:text-foreground hover:border-border-strong transition-all text-sm group"
              >
                <Send size={14} className="text-sky-400 group-hover:scale-110 transition-transform" />
                {t.hero.telegram}
              </a>
            </div>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            variants={item}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-border"
          >
            {statValues.map((val, i) => (
              <div key={i} className="bg-surface/60 backdrop-blur-sm px-6 py-6 text-center">
                <div className="font-heading font-bold text-3xl sm:text-4xl gradient-text mb-1.5">
                  {val}
                </div>
                <div className="text-muted text-xs sm:text-sm leading-tight">
                  {t.hero[stats[i]]}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  )
}
