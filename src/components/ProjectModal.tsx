import { AnimatePresence, motion } from 'framer-motion'
import { X, Github, ExternalLink, Layers, Lightbulb, Wrench, Compass, Rocket } from 'lucide-react'
import type { Project } from '@/data/portfolio'
import { useEffect } from 'react'

type Props = {
  project: Project | null
  onClose: () => void
}

const SECTIONS: { key: keyof Project; icon: typeof Layers; label: string }[] = [
  { key: 'solution', icon: Lightbulb, label: 'Solution' },
  { key: 'architecture', icon: Layers, label: 'Architecture' },
  { key: 'challenges', icon: Wrench, label: 'Challenges' },
  { key: 'lessons', icon: Compass, label: 'Lessons Learned' },
  { key: 'future', icon: Rocket, label: 'Future Improvements' },
]

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (project) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm md:items-center md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.name} project details`}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative my-8 w-full max-w-3xl rounded-3xl shadow-glass"
          >
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-black/40 p-2 text-slate-300 backdrop-blur transition-colors hover:text-white"
            >
              <X size={16} />
            </button>

            <div className="relative h-56 w-full overflow-hidden rounded-t-3xl bg-gradient-to-br from-primary/30 via-secondary/20 to-transparent">
              <div className="absolute inset-0 bg-grid-slate bg-grid opacity-40" />
              <div className="absolute inset-0 flex items-end p-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">{project.timeline}</p>
                  <h2 className="mt-1 font-display text-3xl font-semibold text-white">{project.name}</h2>
                  <p className="mt-1 text-sm text-muted">{project.tagline}</p>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.demoUrl && (
                  <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn-primary text-xs">
                    Live Demo <ExternalLink size={14} />
                  </a>
                )}
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost text-xs">
                  View Code <Github size={14} />
                </a>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-muted">
                  Problem Statement
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.problem}</p>
              </div>

              {SECTIONS.map(({ key, icon: Icon, label }) => (
                <div key={key} className="mt-6 border-t border-white/10 pt-6">
                  <h3 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-widest text-muted">
                    <Icon size={14} className="text-primary" /> {label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{project[key] as string}</p>
                </div>
              ))}

              <div className="mt-6 border-t border-white/10 pt-6">
                <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-muted">
                  Key Features
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-slate-300">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
