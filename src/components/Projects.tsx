import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { projects } from '@/data/portfolio'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'

export default function Projects() {
  const [query, setQuery] = useState('')
  const [tech, setTech] = useState<string | null>(null)
  const [activeId, setActiveId] = useState<string | null>(null)

  const allTech = useMemo(
    () => Array.from(new Set(projects.flatMap((p) => p.stack))).slice(0, 8),
    []
  )

  const filtered = projects.filter((p) => {
    const matchesQuery =
      query.trim() === '' ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.tagline.toLowerCase().includes(query.toLowerCase())
    const matchesTech = !tech || p.stack.includes(tech)
    return matchesQuery && matchesTech
  })

  const activeProject = projects.find((p) => p.id === activeId) ?? null

  return (
    <section id="projects" className="section-shell">
      <span className="eyebrow">04 — Projects</span>
      <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
        Things I&rsquo;ve built
      </h2>
      <p className="mt-3 max-w-xl text-muted">
        Each one started as a problem worth solving. Open a card for the full build story.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-full border border-white/10 bg-white/[0.03] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-muted focus:border-primary/50 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setTech(null)}
            className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
              !tech ? 'border-primary/50 bg-primary/10 text-white' : 'border-white/10 text-muted hover:text-white'
            }`}
          >
            All
          </button>
          {allTech.map((t) => (
            <button
              key={t}
              onClick={() => setTech(t === tech ? null : t)}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                tech === t ? 'border-primary/50 bg-primary/10 text-white' : 'border-white/10 text-muted hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
          >
            <ProjectCard project={project} onOpen={setActiveId} />
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full py-12 text-center text-sm text-muted">
            No projects match that search — try a different keyword or filter.
          </p>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveId(null)} />
    </section>
  )
}
