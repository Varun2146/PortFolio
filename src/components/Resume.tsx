import { motion } from 'framer-motion'
import { Download, Printer, FileText } from 'lucide-react'
import { profile } from '@/data/portfolio'

export default function Resume() {
  const handlePrint = () => {
    const frame = document.createElement('iframe')
    frame.style.display = 'none'
    frame.src = profile.resumeUrl
    document.body.appendChild(frame)
    frame.onload = () => {
      frame.contentWindow?.print()
    }
  }

  return (
    <section id="resume" className="section-shell">
      <span className="eyebrow">07 — Resume</span>
      <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
        Take a closer look
      </h2>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card mt-10 flex flex-col items-center gap-8 p-10 text-center md:flex-row md:text-left"
      >
        <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20">
          <FileText size={32} className="text-primary" />
        </div>

        <div className="flex-1">
          <h3 className="font-display text-lg font-semibold text-white">{profile.name} — Resume</h3>
          <p className="mt-1 text-sm text-muted">
            Full breakdown of experience, education, and technical skills in one PDF page.
          </p>
        </div>

        <div className="flex shrink-0 gap-3">
          <a href={profile.resumeUrl} download className="btn-primary text-sm">
            Download <Download size={15} />
          </a>
          <button onClick={handlePrint} className="btn-ghost text-sm">
            Print <Printer size={15} />
          </button>
        </div>
      </motion.div>
    </section>
  )
}
