import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '@/data/portfolio'

export default function Certifications() {
  return (
    <section id="certifications" className="section-shell">
      <span className="eyebrow">05 — Certifications</span>
      <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
        Credentials
      </h2>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <motion.a
            key={cert.id}
            href={cert.demoUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -5 }}
            className="glass-card group flex items-start gap-4 p-5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary">
              <Award size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-display text-sm font-semibold text-white">{cert.name}</h3>
              <p className="mt-0.5 text-xs text-muted">{cert.issuer}</p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-accent">{cert.date}</p>
            </div>
            <ExternalLink
              size={14}
              className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
            />
          </motion.a>
        ))}
      </div>
    </section>
  )
}
