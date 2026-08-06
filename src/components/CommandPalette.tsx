import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, ArrowRight, Github, Linkedin, Download, Mail } from 'lucide-react'
import { navLinks, profile } from '@/data/portfolio'

type Props = {
  open: boolean
  onClose: () => void
}

type Command = {
  label: string
  hint: string
  icon: typeof ArrowRight
  action: () => void
}

export default function CommandPalette({ open, onClose }: Props) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  const commands: Command[] = [
    ...navLinks.map((link) => ({
      label: `Go to ${link.label}`,
      hint: 'Navigate',
      icon: ArrowRight,
      action: () => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' }),
    })),
    { label: 'Open GitHub', hint: 'External', icon: Github, action: () => window.open(profile.socials.github, '_blank') },
    { label: 'Open LinkedIn', hint: 'External', icon: Linkedin, action: () => window.open(profile.socials.linkedin, '_blank') },
    { label: 'Download Resume', hint: 'File', icon: Download, action: () => window.open(profile.resumeUrl, '_blank') },
    { label: `Email ${profile.name}`, hint: 'Contact', icon: Mail, action: () => window.open(`mailto:${profile.email}`) },
  ]

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()))

  const runCommand = (cmd: Command) => {
    cmd.action()
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 pt-24 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-lg overflow-hidden rounded-2xl shadow-glass"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search size={16} className="text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search..."
                className="w-full bg-transparent text-sm text-white placeholder:text-muted focus:outline-none"
              />
              <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <p className="px-3 py-6 text-center text-sm text-muted">No matching commands.</p>
              )}
              {filtered.map((cmd) => (
                <button
                  key={cmd.label}
                  onClick={() => runCommand(cmd)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-slate-200 transition-colors hover:bg-white/[0.06]"
                >
                  <cmd.icon size={15} className="text-primary" />
                  <span className="flex-1">{cmd.label}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{cmd.hint}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
