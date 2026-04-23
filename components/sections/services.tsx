'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Monitor, Zap, GitMerge, Shield } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/lib/i18n'
import { services } from '@/data/services'

const icons: Record<string, React.ElementType> = { Monitor, Zap, GitMerge, Shield }

export function Services() {
  const { t, lang } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="section-anchor py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/20 to-background pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <Badge variant="accent" className="mb-5">{t.services.badge}</Badge>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl">
                {t.services.title}
              </h2>
              <p className="text-muted text-base sm:text-lg max-w-xs sm:text-right leading-snug">
                {t.services.subtitle}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Services grid — 2x2 */}
        <div className="grid sm:grid-cols-2 gap-4">
          {services.map((service, i) => {
            const Icon = icons[service.icon] ?? Monitor
            const title = lang === 'ru' ? service.titleRu : service.titleEn
            const desc = lang === 'ru' ? service.descRu : service.descEn

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group glass rounded-2xl p-7 relative overflow-hidden cursor-default card-hover"
              >
                {/* Top accent line */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-start gap-5">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 group-hover:scale-105 transition-all duration-300">
                    <Icon size={22} className="text-accent" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-accent transition-colors duration-200">
                      {title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-4">{desc}</p>

                    {/* Feature pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {service.features.map((f) => (
                        <span
                          key={f}
                          className="bg-elevated text-muted text-[11px] px-2.5 py-1 rounded-full"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
