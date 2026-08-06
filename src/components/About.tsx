import { motion } from 'framer-motion'
import { GraduationCap, Target, Sparkles } from 'lucide-react'
import { about } from '@/data/portfolio'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function About() {
  return (
    <section id="about" className="section-shell">
      <motion.span
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="eyebrow"
      >
        01 — About
      </motion.span>
      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl"
      >
        Engineering Journey
      </motion.h2>

      <div className="mt-14 grid gap-12 lg:grid-cols-5">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="lg:col-span-2"
        >
          <p className="text-lg leading-relaxed text-slate-300">{about.summary}</p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
            <div className="glass-card flex items-start gap-3 p-4">
              <GraduationCap size={20} className="mt-0.5 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-semibold text-white">{about.cgpa} CGPA</p>
                <p className="text-xs text-muted">{about.degree}</p>
              </div>
            </div>
            <div className="glass-card flex items-start gap-3 p-4">
              <Target size={20} className="mt-0.5 shrink-0 text-secondary" />
              <div>
                <p className="text-sm font-semibold text-white">Career Goal</p>
                <p className="text-xs text-muted">{about.goal}</p>
              </div>
            </div>
            <div className="glass-card flex items-start gap-3 p-4">
              <Sparkles size={20} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <p className="text-sm font-semibold text-white">Passion</p>
                <p className="text-xs text-muted">{about.passion}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative lg:col-span-3">
          <div className="absolute bottom-0 left-[7px] top-2 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />
          <div className="flex flex-col gap-10">
            {about.timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="relative pl-8"
              >
                <span className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-base bg-gradient-to-br from-primary to-secondary shadow-glow" />
                <p className="font-mono text-xs uppercase tracking-widest text-accent">{item.year}</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
