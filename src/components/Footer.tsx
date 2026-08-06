import { Github, Linkedin, Mail, Code } from 'lucide-react'
import { navLinks, profile } from '@/data/portfolio'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-surface/40">
      <div className="section-shell !py-14">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <a href="#top" className="font-display text-lg font-semibold text-white">
              {profile.name}
              <span className="text-primary">.</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted">{profile.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Quick Links</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {navLinks.slice(0, 4).map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm text-slate-300 hover:text-white">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">More</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {navLinks.slice(4).map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-sm text-slate-300 hover:text-white">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">Connect</p>
              <div className="mt-4 flex gap-3">
                <a href={profile.socials.github} target="_blank" rel="noreferrer" className="text-muted hover:text-white" aria-label="GitHub"><Github size={17} /></a>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-white" aria-label="LinkedIn"><Linkedin size={17} /></a>
                <a href={profile.socials.leetcode} target="_blank" rel="noreferrer" className="text-muted hover:text-white" aria-label="LeetCode"><Code size={17} /></a>
                <a href={`mailto:${profile.email}`} className="text-muted hover:text-white" aria-label="Email"><Mail size={17} /></a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-muted">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="text-xs text-muted">Built with React, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
