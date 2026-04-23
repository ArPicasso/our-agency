'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Layout, Zap, CheckCircle2, X, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/lib/i18n'
import { pricingPlans, type PricingPlan } from '@/data/pricing'
import { scrollToSection } from '@/lib/utils'
import { cn } from '@/lib/utils'

const planIcons: Record<string, React.ElementType> = { Layout, Zap }

function PricingModal({
  plan,
  onClose,
  t,
  lang,
}: {
  plan: PricingPlan
  onClose: () => void
  t: ReturnType<typeof useI18n>['t']
  lang: string
}) {
  const features = lang === 'ru' ? plan.featuresRu : plan.featuresEn
  const title = lang === 'ru' ? plan.titleRu : plan.titleEn

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-background/75 backdrop-blur-xl" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.97 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full sm:max-w-md bg-surface border border-border-strong rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border">
          <div>
            <div className="text-accent text-xs font-semibold uppercase tracking-widest mb-1">
              {t.pricing.included}
            </div>
            <h3 className="font-heading font-bold text-xl">{title}</h3>
            <p className="text-muted text-sm mt-1">
              {t.pricing.fromLabel} <span className="text-accent font-bold text-lg">{plan.currency}{plan.price}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full glass flex items-center justify-center text-muted hover:text-foreground transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Features list */}
        <div className="p-6 space-y-3">
          {features.map((feat, i) => (
            <motion.div
              key={feat}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3"
            >
              <CheckCircle2 size={16} className="text-accent mt-0.5 flex-shrink-0" />
              <span className="text-sm text-foreground/80">{feat}</span>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="px-6 pb-6">
          <button
            onClick={() => { onClose(); scrollToSection('contact') }}
            className="w-full h-11 rounded-full bg-accent text-background text-sm font-semibold hover:bg-accent-dim transition-all duration-200 shadow-[0_0_16px_rgba(0,229,255,0.25)] flex items-center justify-center gap-2 group"
          >
            {t.pricing.customCta}
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Pricing() {
  const { t, lang } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activePlan, setActivePlan] = useState<PricingPlan | null>(null)

  return (
    <section id="pricing" className="section-anchor py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10" ref={ref}>
        {/* Header */}
        <div className="mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <Badge variant="accent" className="mb-5">{t.pricing.badge}</Badge>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl">
                {t.pricing.title}
              </h2>
              <p className="text-muted text-base sm:text-right max-w-xs leading-snug">
                {t.pricing.subtitle}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Pricing cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {pricingPlans.map((plan, i) => {
            const Icon = planIcons[plan.icon] ?? Layout
            const title = lang === 'ru' ? plan.titleRu : plan.titleEn
            const desc = lang === 'ru' ? plan.descRu : plan.descEn

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  'relative group flex flex-col rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden',
                  plan.popular
                    ? 'border-accent/40 bg-accent/5 hover:border-accent/70 shadow-[0_0_30px_rgba(0,229,255,0.08)]'
                    : 'border-border glass hover:border-border-strong'
                )}
                onClick={() => setActivePlan(plan)}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-accent text-background text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                      {t.pricing.popular}
                    </span>
                  </div>
                )}

                {/* Top glow for popular */}
                {plan.popular && (
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
                )}

                <div className="p-7 flex flex-col flex-1">
                  {/* Icon + title */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className={cn(
                      'w-11 h-11 rounded-xl flex items-center justify-center',
                      plan.popular ? 'bg-accent/20' : 'bg-elevated group-hover:bg-accent/10 transition-colors'
                    )}>
                      <Icon size={20} className="text-accent" />
                    </div>
                    <h3 className="font-heading font-semibold text-base leading-tight pr-8">
                      {title}
                    </h3>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-muted text-sm">{t.pricing.fromLabel}</span>
                      <span className="font-heading font-bold text-4xl gradient-text">
                        {plan.currency}{plan.price}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted text-sm leading-relaxed mb-6 flex-1">{desc}</p>

                  {/* "What's included" button */}
                  <button
                    className={cn(
                      'w-full h-10 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 group/btn',
                      plan.popular
                        ? 'bg-accent text-background hover:bg-accent-dim shadow-[0_0_16px_rgba(0,229,255,0.25)]'
                        : 'border border-border-strong text-muted hover:text-accent hover:border-accent/40 bg-transparent'
                    )}
                    onClick={(e) => { e.stopPropagation(); setActivePlan(plan) }}
                  >
                    {t.pricing.detailsBtn}
                    <ArrowRight
                      size={14}
                      className="group-hover/btn:translate-x-0.5 transition-transform"
                    />
                  </button>
                </div>
              </motion.div>
            )
          })}

          {/* Custom / Enterprise card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: pricingPlans.length * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-2xl p-7 flex flex-col justify-between border-dashed hover:border-accent/30 transition-colors group"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-elevated flex items-center justify-center mb-5 group-hover:bg-accent/10 transition-colors">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-heading font-semibold text-base mb-2">{t.pricing.customTitle}</h3>
              <p className="text-muted text-sm leading-relaxed mb-6">{t.pricing.customDesc}</p>
            </div>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full h-10 rounded-xl border border-border-strong text-sm font-medium text-muted hover:text-accent hover:border-accent/40 transition-all duration-200"
            >
              {t.pricing.customCta}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activePlan && (
          <PricingModal
            plan={activePlan}
            onClose={() => setActivePlan(null)}
            t={t}
            lang={lang}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
