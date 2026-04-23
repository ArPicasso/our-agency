'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { X, ExternalLink, Github, CheckCircle2, ChevronRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/lib/i18n'
import { projects, type Project, type ProjectCategory } from '@/data/projects'
import { cn } from '@/lib/utils'

const FILTERS: { key: 'all' | ProjectCategory; label: string }[] = [
  { key: 'all', label: 'all' },
  { key: 'websites', label: 'websites' },
  { key: 'scripts', label: 'scripts' },
  { key: 'fullcycle', label: 'fullcycle' },
]

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="group glass rounded-2xl overflow-hidden cursor-pointer card-hover relative"
    >
      {/* Gradient visual */}
      <div className={cn('w-full h-44 bg-gradient-to-br relative overflow-hidden', project.gradient)}>
        <div className="absolute inset-0 dot-grid opacity-40" />
        <div className="absolute bottom-4 left-4 right-4">
          <span className="text-xs text-white/50 font-mono">{project.tech.slice(0, 3).join(' · ')}</span>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-2 text-accent text-sm font-medium">
            Смотреть кейс <ChevronRight size={16} />
          </div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-heading font-semibold text-base mb-1 group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="text-muted text-xs leading-relaxed line-clamp-2">{project.tagline}</p>

        {/* Result highlight */}
        <div className="mt-4 pt-4 border-t border-border">
          <span className="text-accent text-xs font-medium">{project.results[0]}</span>
        </div>
      </div>
    </motion.div>
  )
}

function ProjectModal({ project, onClose, t }: {
  project: Project
  onClose: () => void
  t: ReturnType<typeof useI18n>['t']
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-background/80 backdrop-blur-xl" onClick={onClose} />

        {/* Panel */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.97 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-surface border border-border-strong rounded-2xl shadow-2xl"
        >
          {/* Header visual */}
          <div className={cn('w-full h-36 bg-gradient-to-br relative overflow-hidden', project.gradient)}>
            <div className="absolute inset-0 dot-grid opacity-40" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/60 hover:bg-background/80 flex items-center justify-center transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl mb-2">{project.title}</h2>
            <p className="text-muted text-sm mb-8">{project.tagline}</p>

            {/* Problem */}
            <div className="mb-6">
              <h3 className="text-accent text-xs font-semibold uppercase tracking-widest mb-3">
                {t.portfolio.problem}
              </h3>
              <p className="text-sm text-muted/90 leading-relaxed">{project.problem}</p>
            </div>

            {/* Solution */}
            <div className="mb-6">
              <h3 className="text-accent text-xs font-semibold uppercase tracking-widest mb-3">
                {t.portfolio.solution}
              </h3>
              <p className="text-sm text-muted/90 leading-relaxed">{project.solution}</p>
            </div>

            {/* Results */}
            <div className="mb-6">
              <h3 className="text-accent text-xs font-semibold uppercase tracking-widest mb-3">
                {t.portfolio.results}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {project.results.map((r) => (
                  <div key={r} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 size={14} className="text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-foreground/80">{r}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech */}
            <div className="mb-8">
              <h3 className="text-accent text-xs font-semibold uppercase tracking-widest mb-3">
                {t.portfolio.tech}
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge key={tech} variant="muted" className="text-xs">{tech}</Badge>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex gap-3">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-4 text-xs rounded-full bg-accent text-background font-semibold hover:bg-accent-dim transition-colors"
                >
                  <ExternalLink size={13} />
                  {t.portfolio.viewLive}
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-9 px-4 text-xs rounded-full border border-border-strong text-foreground hover:border-accent hover:text-accent transition-colors"
                >
                  <Github size={13} />
                  {t.portfolio.viewGithub}
                </a>
              )}
              <Button size="sm" variant="ghost" onClick={onClose} className="ml-auto">
                {t.portfolio.close}
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export function Portfolio() {
  const { t } = useI18n()
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all')
  const [selected, setSelected] = useState<Project | null>(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const filtered = activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="portfolio" className="section-anchor py-24 sm:py-32 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-elevated/10 to-background pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="accent" className="mb-6">{t.portfolio.badge}</Badge>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl mb-4">
              {t.portfolio.title}
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">{t.portfolio.subtitle}</p>
          </motion.div>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex justify-center gap-2 mb-10 flex-wrap"
        >
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                activeFilter === f.key
                  ? 'bg-accent text-background shadow-[0_0_15px_rgba(0,229,255,0.3)]'
                  : 'glass text-muted hover:text-foreground hover:border-border-strong'
              )}
            >
              {t.portfolio[f.key as keyof typeof t.portfolio]}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelected(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal
            project={selected}
            onClose={() => setSelected(null)}
            t={t}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
