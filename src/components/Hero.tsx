import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, Mail } from 'lucide-react'
import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { profile } from '@/data/portfolio'
import { useTypewriter } from '@/hooks/useTypewriter'

function Particles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2.5 + 1,
        delay: Math.random() * 6,
        duration: Math.random() * 6 + 6,
      })),
    []
  )

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-accent/60"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            boxShadow: '0 0 8px 1px rgba(6,182,212,0.6)',
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  const role = useTypewriter(profile.roles)
  const nameRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!nameRef.current) return
    const letters = nameRef.current.querySelectorAll('.hero-letter')
    gsap.fromTo(
      letters,
      { yPercent: 120, opacity: 0, rotateZ: 6 },
      { yPercent: 0, opacity: 1, rotateZ: 0, duration: 0.8, stagger: 0.035, ease: 'power4.out', delay: 0.15 }
    )
  }, [])

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid-slate bg-grid [mask-image:radial-gradient(ellipse_80%_60%_at_50%_20%,#000_30%,transparent_100%)]" />
      <div className="absolute inset-0 bg-radial-fade" />

      <div
        className="absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-primary/25 blur-[110px] animate-blob"
        aria-hidden="true"
      />
      <div
        className="absolute -right-24 top-56 h-[380px] w-[380px] rounded-full bg-secondary/25 blur-[110px] animate-blob"
        style={{ animationDelay: '3s' }}
        aria-hidden="true"
      />
      <div
        className="absolute left-1/3 bottom-0 h-[300px] w-[300px] rounded-full bg-accent/15 blur-[110px] animate-blob"
        style={{ animationDelay: '5s' }}
        aria-hidden="true"
      />

      <Particles />

      <div className="section-shell relative z-10 flex flex-col items-start !py-0">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-6"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Open to Software Engineering roles
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          Hi, I&rsquo;m{' '}
          <span ref={nameRef} className="gradient-text inline-block overflow-hidden align-bottom">
            {profile.name.split('').map((char, i) => (
              <span key={i} className="hero-letter inline-block" style={{ opacity: 0 }}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 flex h-9 items-center font-mono text-xl text-slate-300 sm:text-2xl"
        >
          <span className="mr-2 text-muted">{'>'}</span>
          {role}
          <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-accent" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#projects" className="btn-primary group">
            View Projects
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a href={profile.resumeUrl} download className="btn-ghost group">
            Download Resume
            <Download size={16} className="transition-transform group-hover:-translate-y-0.5" />
          </a>
          <a href="#contact" className="btn-ghost group">
            Contact Me
            <Mail size={16} />
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  )
}
