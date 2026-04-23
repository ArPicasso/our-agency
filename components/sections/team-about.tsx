'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, Globe, Sparkles, Linkedin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { WorldMap } from '@/components/world-map'
import { useI18n } from '@/lib/i18n'
import { team } from '@/data/team'
import { cn } from '@/lib/utils'

function TeamCard({ member, index, inView }: {
  member: typeof team[0]
  index: number
  inView: boolean
}) {
  const { lang } = useI18n()

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group glass rounded-2xl overflow-hidden card-hover"
    >
      {/* Avatar */}
      <div className={cn('h-32 bg-gradient-to-br relative overflow-hidden', member.gradient)}>
        <div className="absolute inset-0 dot-grid opacity-25" />

        {/* Initials */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-background/25 backdrop-blur-sm border border-white/15 flex items-center justify-center">
            <span className="font-heading font-bold text-lg text-white/90">
              {member.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
            </span>
          </div>
        </div>

        {/* Flag */}
        <div className="absolute top-3 right-3 text-xl">{member.flag}</div>

        {/* Timezone — shows on hover */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-background/50 backdrop-blur-sm rounded-full px-2 py-1 text-[11px] text-white/70 opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0 duration-200">
          <Clock size={10} />
          {lang === 'ru' ? member.timezone : member.utcOffset} · {member.utcOffset}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <h3 className="font-heading font-semibold text-sm leading-tight">{member.name}</h3>
            <p className="text-accent text-xs mt-0.5">
              {lang === 'ru' ? member.roleRu : member.roleEn}
            </p>
          </div>
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-7 h-7 rounded-lg bg-elevated flex items-center justify-center text-muted hover:text-accent hover:bg-accent/10 transition-colors flex-shrink-0"
            >
              <Linkedin size={13} />
            </a>
          )}
        </div>

        <p className="text-muted text-xs leading-relaxed mt-2 line-clamp-2">
          {lang === 'ru' ? member.bioRu : member.bioEn}
        </p>

        <div className="mt-3 flex items-center gap-1.5">
          <span className="text-sm">{member.flag}</span>
          <span className="text-muted text-[11px]">
            {lang === 'ru' ? member.country : member.countryEn}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export function TeamAbout() {
  const { t, lang } = useI18n()

  const aboutRef = useRef(null)
  const aboutInView = useInView(aboutRef, { once: true, margin: '-80px' })

  const teamRef = useRef(null)
  const teamInView = useInView(teamRef, { once: true, margin: '-80px' })

  const advantages = [
    { icon: Clock, titleKey: 'adv1Title' as const, descKey: 'adv1Desc' as const },
    { icon: Globe, titleKey: 'adv2Title' as const, descKey: 'adv2Desc' as const },
    { icon: Sparkles, titleKey: 'adv3Title' as const, descKey: 'adv3Desc' as const },
  ]

  return (
    <section id="team" className="section-anchor py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/20 to-background pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* ── ABOUT BLOCK ─────────────────────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24" ref={aboutRef}>
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={aboutInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <Badge variant="accent" className="mb-6">{t.teamAbout.aboutBadge}</Badge>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6">
              {t.teamAbout.aboutTitle}
            </h2>

            <p className="text-muted text-lg leading-relaxed mb-4">{t.teamAbout.aboutP1}</p>
            <p className="text-muted text-lg leading-relaxed mb-10">{t.teamAbout.aboutP2}</p>

            {/* Advantages */}
            <div className="space-y-3">
              {advantages.map(({ icon: Icon, titleKey, descKey }, i) => (
                <motion.div
                  key={titleKey}
                  initial={{ opacity: 0, y: 12 }}
                  animate={aboutInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4 glass rounded-xl p-4 group hover:border-accent/15 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Icon size={16} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-0.5">{t.teamAbout[titleKey]}</p>
                    <p className="text-muted text-xs leading-relaxed">{t.teamAbout[descKey]}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={aboutInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="glass rounded-2xl p-6">
              <p className="text-muted text-xs font-medium uppercase tracking-widest mb-5">
                {t.teamAbout.mapTitle}
              </p>

              <WorldMap lang={lang} />

              {/* Country pills */}
              <div className="flex flex-wrap gap-2 mt-5">
                {[
                  { flag: '🇺🇿', ru: 'Узбекистан', en: 'Uzbekistan', tz: 'UTC+5' },
                  { flag: '🇷🇺', ru: 'Россия', en: 'Russia', tz: 'UTC+3' },
                  { flag: '🇬🇪', ru: 'Грузия', en: 'Georgia', tz: 'UTC+4' },
                  { flag: '🇩🇪', ru: 'Германия', en: 'Germany', tz: 'UTC+1' },
                ].map((c) => (
                  <div
                    key={c.ru}
                    className="flex items-center gap-2 bg-elevated rounded-full px-3 py-1.5 text-xs"
                  >
                    <span>{c.flag}</span>
                    <span className="text-foreground/80">{lang === 'ru' ? c.ru : c.en}</span>
                    <span className="text-muted">{c.tz}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── TEAM GRID ────────────────────────────────────────────────────── */}
        <div ref={teamRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="mb-10"
          >
            <Badge variant="accent" className="mb-5">{t.teamAbout.teamBadge}</Badge>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl">
                {t.teamAbout.teamTitle}
              </h2>
              <p className="text-muted text-base max-w-xs sm:text-right">
                {t.teamAbout.teamSubtitle}
              </p>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {team.map((member, i) => (
              <TeamCard key={member.id} member={member} index={i} inView={teamInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
