import { motion } from 'framer-motion'
import { BrainCircuit, Code2, Database, Layout, Server, Wrench, type LucideIcon } from 'lucide-react'
import { skills } from '@/data/portfolio'

const ICONS: Record<string, LucideIcon> = {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  BrainCircuit,
}

export default function Skills() {
  return (
    <section id="skills" className="section-shell">
      <span className="eyebrow">02 — Skills</span>
      <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
        Tools I reach for
      </h2>
      <p className="mt-3 max-w-xl text-muted">
        A working toolkit built from real projects, not a checklist — grouped by where each piece fits.
      </p>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => {
          const Icon = ICONS[group.icon] ?? Code2
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="glass-card group relative overflow-hidden p-6"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/10 blur-2xl transition-all duration-500 group-hover:bg-primary/25" />

              <div className="relative flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary">
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{group.category}</h3>
              </div>

              <div className="relative mt-6 flex flex-col gap-4">
                {group.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="font-mono text-muted">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
