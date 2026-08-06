import { useState } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Github, Linkedin, Mail, Send, MapPin, Phone, Code } from 'lucide-react'
import { profile } from '@/data/portfolio'

type Status = 'idle' | 'sending' | 'sent' | 'error'

// Set these three values from your EmailJS dashboard (or via .env, see .env.example).
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? ''
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? ''
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? ''

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section-shell">
      <span className="eyebrow">08 — Contact</span>
      <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
        Let&rsquo;s work together
      </h2>
      <p className="mt-3 max-w-xl text-muted">
        Have a role, a project, or just a question? My inbox is open.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card flex flex-col gap-5 p-6 lg:col-span-2"
        >
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-sm text-slate-300 hover:text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.05] text-primary"><Mail size={16} /></span>
            {profile.email}
          </a>
          <a href={`tel:${profile.phone}`} className="flex items-center gap-3 text-sm text-slate-300 hover:text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.05] text-primary"><Phone size={16} /></span>
            {profile.phone}
          </a>
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.05] text-primary"><MapPin size={16} /></span>
            {profile.location}
          </div>

          <div className="mt-2 flex gap-3 border-t border-white/10 pt-5">
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2.5" aria-label="GitHub">
              <Github size={16} />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2.5" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            <a href={profile.socials.leetcode} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2.5" aria-label="LeetCode">
              <Code size={16} />
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="glass-card flex flex-col gap-4 p-6 lg:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted focus:border-primary/50 focus:outline-none"
            />
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your email"
              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted focus:border-primary/50 focus:outline-none"
            />
          </div>
          <textarea
            required
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="What's on your mind?"
            rows={5}
            className="resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted focus:border-primary/50 focus:outline-none"
          />

          <button type="submit" disabled={status === 'sending'} className="btn-primary self-start text-sm disabled:opacity-60">
            {status === 'sending' ? 'Sending...' : 'Send Message'}
            <Send size={15} />
          </button>

          {status === 'sent' && <p className="text-sm text-emerald-400">Message sent — I&rsquo;ll get back to you soon.</p>}
          {status === 'error' && (
            <p className="text-sm text-red-400">
              {!SERVICE_ID
                ? 'EmailJS isn\u2019t configured yet — add your keys in .env (see .env.example).'
                : 'Something went wrong sending that. Try emailing me directly.'}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
