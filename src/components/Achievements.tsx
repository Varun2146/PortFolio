import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { stats } from '@/data/portfolio'
import { useCountUp } from '@/hooks/useCountUp'

function StatItem({ value, label, suffix, decimal }: { value: number; label: string; suffix: string; decimal?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  // For decimal stats (e.g. CGPA 9.1) we animate over value*10 internally, then divide back down for display.
  const count = useCountUp(decimal ? value * 10 : value, inView)
  const display = decimal ? (count / 10).toFixed(1) : count

  return (
    <div ref={ref} className="glass-card p-6 text-center">
      <p className="font-display text-4xl font-bold text-white sm:text-5xl">
        {display}
        <span className="text-primary">{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  )
}

export default function Achievements() {
  return (
    <section className="section-shell">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        06 — By the Numbers
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.05 }}
        className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl"
      >
        Achievements
      </motion.h2>

      <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-5">
        {stats.map((s) => (
          <StatItem
            key={s.label}
            value={s.value}
            label={s.label}
            suffix={s.suffix}
            decimal={!Number.isInteger(s.value)}
          />
        ))}
      </div>
    </section>
  )
}
