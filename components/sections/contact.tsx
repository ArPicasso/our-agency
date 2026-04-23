'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, MessageCircle, Mail, Linkedin, CheckCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useI18n } from '@/lib/i18n'
import { cn } from '@/lib/utils'

// ── DIRECT CONTACT LINKS — edit here ─────────────────────────────────────────
const directLinks = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    href: 'https://wa.me/998901234567',
    color: 'text-green-400',
    bg: 'bg-green-400/8 hover:bg-green-400/15',
    border: 'hover:border-green-400/30',
  },
  {
    icon: Send,
    label: 'Telegram',
    href: 'https://t.me/jorabek_agency',
    color: 'text-sky-400',
    bg: 'bg-sky-400/8 hover:bg-sky-400/15',
    border: 'hover:border-sky-400/30',
  },
  {
    icon: Mail,
    label: 'hello@jorabek.agency',
    href: 'mailto:hello@jorabek.agency',
    color: 'text-accent',
    bg: 'bg-accent/8 hover:bg-accent/15',
    border: 'hover:border-accent/30',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/company/jorabek',
    color: 'text-blue-400',
    bg: 'bg-blue-400/8 hover:bg-blue-400/15',
    border: 'hover:border-blue-400/30',
  },
]

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
  budget: z.string().optional(),
})
type FormData = z.infer<typeof schema>

export function Contact() {
  const { t } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    // ── REPLACE WITH REAL FORM SERVICE ────────────────────────────────────────
    // Option A — Formspree (free, no backend):
    //   1. Create account at formspree.io
    //   2. Replace URL below:
    //   await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    //     method: 'POST', headers: { 'Accept': 'application/json' },
    //     body: JSON.stringify(data),
    //   })
    // Option B — Resend/SendGrid: add an API route back when hosting on Vercel
    console.log('[Contact Form]', data)
    await new Promise((r) => setTimeout(r, 600)) // simulate request
    setSubmitted(true)
    reset()
  }

  return (
    <section id="contact" className="section-anchor py-24 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-35" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10" ref={ref}>
        {/* Header */}
        <div className="mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <Badge variant="accent" className="mb-5">{t.contact.badge}</Badge>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-3">
              {t.contact.title}
            </h2>
            <p className="text-muted text-lg">{t.contact.subtitle}</p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start max-w-5xl">
          {/* Form — 3 cols */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-7 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-14 gap-4 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                    <CheckCircle size={28} className="text-accent" />
                  </div>
                  <p className="text-base font-medium">{t.contact.success}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      {...register('name')}
                      placeholder={t.contact.name}
                      className={cn(
                        'w-full bg-elevated border rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors',
                        errors.name ? 'border-red-500/50' : 'border-border'
                      )}
                    />
                    <input
                      {...register('email')}
                      type="email"
                      placeholder={t.contact.email}
                      className={cn(
                        'w-full bg-elevated border rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors',
                        errors.email ? 'border-red-500/50' : 'border-border'
                      )}
                    />
                  </div>

                  {/* Budget radio */}
                  <div>
                    <p className="text-xs text-muted mb-2">{t.contact.budgetLabel}</p>
                    <div className="flex flex-wrap gap-2">
                      {t.contact.budgetOptions.map((opt) => (
                        <label key={opt} className="cursor-pointer">
                          <input type="radio" value={opt} {...register('budget')} className="sr-only peer" />
                          <span className="inline-block px-3 py-1.5 rounded-full text-xs border border-border text-muted peer-checked:border-accent peer-checked:text-accent peer-checked:bg-accent/10 transition-all hover:border-border-strong cursor-pointer">
                            {opt}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <textarea
                    {...register('message')}
                    rows={5}
                    placeholder={t.contact.message}
                    className={cn(
                      'w-full bg-elevated border rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors resize-none',
                      errors.message ? 'border-red-500/50' : 'border-border'
                    )}
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-11 rounded-full bg-accent text-background text-sm font-semibold hover:bg-accent-dim transition-all duration-200 shadow-[0_0_16px_rgba(0,229,255,0.25)] hover:shadow-[0_0_24px_rgba(0,229,255,0.4)] active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2 group"
                  >
                    <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    {isSubmitting ? t.contact.submitting : t.contact.submit}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Direct links — 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="lg:col-span-2 space-y-3"
          >
            <p className="text-muted text-sm mb-5 font-medium">{t.contact.orContact}</p>

            {directLinks.map(({ icon: Icon, label, href, color, bg, border }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'flex items-center gap-3 p-4 rounded-xl border border-border transition-all duration-200 group',
                  bg, border
                )}
              >
                <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', bg)}>
                  <Icon size={18} className={color} />
                </div>
                <span className="text-sm font-medium text-muted group-hover:text-foreground transition-colors">
                  {label}
                </span>
              </a>
            ))}

            <div className="mt-6 p-4 rounded-xl bg-accent/5 border border-accent/10 text-xs text-muted leading-relaxed">
              <span className="text-accent font-semibold">⚡</span>{' '}
              {t.contact.badge === 'Контакты'
                ? 'Отвечаем в течение 2 часов (пн–пт, 9:00–20:00 UTC+5)'
                : 'We respond within 2 hours (Mon–Fri, 9:00–20:00 UTC+5)'}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
