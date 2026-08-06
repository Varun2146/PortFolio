import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '@/data/portfolio'

const COVER_GRADIENTS: Record<string, string> = {
  wardrobe: 'from-primary/40 via-secondary/30 to-transparent',
  study: 'from-accent/40 via-primary/30 to-transparent',
  weather: 'from-secondary/40 via-accent/30 to-transparent',
}

type Props = {
  project: Project
  onOpen: (id: string) => void
}

export default function ProjectCard({ project, onOpen }: Props) {
  const ref = useRef<HTMLButtonElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -8, y: px * 8 })
  }

  const reset = () => setTilt({ x: 0, y: 0 })

  return (
    <motion.button
      ref={ref}
      onClick={() => onOpen(project.id)}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      className="group relative w-full rounded-2xl bg-gradient-to-br from-white/10 via-white/[0.03] to-transparent p-[1px] text-left transition-transform duration-150 ease-out"
    >
      <div className="glass-card relative overflow-hidden p-0">
        <div className={`relative h-44 w-full bg-gradient-to-br ${COVER_GRADIENTS[project.cover] ?? 'from-primary/30 to-transparent'} bg-surface`}>
          <div className="absolute inset-0 bg-grid-slate bg-grid opacity-40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-4xl font-bold text-white/10">{project.name}</span>
          </div>
          <div className="absolute right-3 top-3 flex gap-2">
            <span className="rounded-full border border-white/10 bg-black/30 p-2 text-slate-200 backdrop-blur transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRight size={14} />
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-white">{project.name}</h3>
            <Github size={15} className="text-muted" />
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.tagline}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.button>
  )
}
