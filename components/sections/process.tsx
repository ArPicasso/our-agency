'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, FileSearch, Figma, Code2, FlaskConical, Rocket } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/lib/i18n'
import { scrollToSection } from '@/lib/utils'

const stepIcons = [MessageCircle, FileSearch, Figma, Code2, FlaskConical, Rocket]

export function Process() {
  const { t } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const ctaRef = useRef(null)
  const ctaInView = useInView(ctaRef, { once: true, margin: '-60px' })

  return (
    <section id="process" className="section-anchor py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 line-grid opacity-20" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="mb-16" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <Badge variant="accent" className="mb-5">{t.process.badge}</Badge>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-3">
              {t.process.title}
            </h2>
            <p className="text-muted text-lg max-w-lg">{t.process.subtitle}</p>
          </motion.div>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical connector line (desktop) */}
          <div className="hidden lg:block absolute left-[26px] top-6 bottom-6 w-px bg-gradient-to-b from-accent/40 via-accent/10 to-transparent" />

          <div className="flex flex-col gap-0">
            {t.process.steps.map((step, i) => {
              const Icon = stepIcons[i]
              const isLast = i === t.process.steps.length - 1

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="flex gap-6 lg:gap-8 group"
                >
                  {/* Number + icon column */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <div
                      className={`relative z-10 w-[52px] h-[52px] rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
                        i === 0
                          ? 'bg-accent text-background shadow-[0_0_20px_rgba(0,229,255,0.35)]'
                          : 'glass group-hover:bg-accent/10 group-hover:border-accent/30'
                      }`}
                    >
                      <Icon size={20} className={i === 0 ? 'text-background' : 'text-accent'} />
                    </div>
                    {!isLast && (
                      <div className="lg:hidden w-px flex-1 bg-border my-2 min-h-[24px]" />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`flex-1 pb-10 ${isLast ? '' : ''}`}>
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="number-gradient font-heading font-bold text-4xl leading-none opacity-25 select-none">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-heading font-semibold text-lg group-hover:text-accent transition-colors duration-200">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-muted text-[15px] leading-relaxed max-w-xl">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* CTA block */}
        <motion.div
          ref={ctaRef}
          initial={{ opacity: 0, y: 20 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          className="mt-4 pt-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-foreground/80 text-base sm:text-lg font-medium">
            {t.process.ctaText}
          </p>
          <button
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center h-11 px-6 rounded-full bg-accent text-background text-sm font-semibold hover:bg-accent-dim transition-all duration-200 shadow-[0_0_16px_rgba(0,229,255,0.25)] hover:shadow-[0_0_24px_rgba(0,229,255,0.4)] active:scale-95 flex-shrink-0"
          >
            {t.process.ctaBtn}
          </button>
        </motion.div>
      </div>
    </section>
  )
}
