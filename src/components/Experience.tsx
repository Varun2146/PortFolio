import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Briefcase } from 'lucide-react'
import { experience } from '@/data/portfolio'

export default function Experience() {
  const [openId, setOpenId] = useState<string | null>(experience[0]?.id ?? null)

  return (
    <section id="experience" className="section-shell">
      <span className="eyebrow">03 — Experience</span>
      <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
        Where I&rsquo;ve worked
      </h2>

      <div className="relative mt-14 max-w-3xl">
        <div className="absolute bottom-2 left-[19px] top-2 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

        <div className="flex flex-col gap-6">
          {experience.map((job, i) => {
            const isOpen = openId === job.id
            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative pl-14"
              >
                <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-surface text-primary shadow-glow">
                  <Briefcase size={17} />
                </span>

                <button
                  onClick={() => setOpenId(isOpen ? null : job.id)}
                  className="glass-card w-full p-5 text-left transition-colors hover:border-white/15"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-widest text-accent">{job.period}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {job.role} · {job.company}
                      </h3>
                      <p className="mt-0.5 text-sm text-muted">{job.type}</p>
                    </div>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="mt-1 shrink-0 text-muted">
                      <ChevronDown size={18} />
                    </motion.span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{job.summary}</p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeInOut' }}
                        className="mt-4 flex list-none flex-col gap-2 overflow-hidden border-t border-white/10 pt-4"
                      >
                        {job.details.map((d) => (
                          <li key={d} className="flex gap-2.5 text-sm text-muted">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {d}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
