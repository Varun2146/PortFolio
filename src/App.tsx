import { useEffect, useState } from 'react'
import Loader from '@/components/Loader'
import CursorGlow from '@/components/CursorGlow'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Certifications from '@/components/Certifications'
import Achievements from '@/components/Achievements'
import Resume from '@/components/Resume'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import BackToTop from '@/components/BackToTop'
import CommandPalette from '@/components/CommandPalette'
import { useTheme } from '@/hooks/useTheme'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [loaderDone, setLoaderDone] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {loading && <Loader onDone={() => { setLoading(false); setLoaderDone(true) }} />}

      <div
        className="relative min-h-screen bg-base transition-opacity duration-700"
        style={{ opacity: loaderDone || !loading ? 1 : 0 }}
      >
        <CursorGlow />
        <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenPalette={() => setPaletteOpen(true)} />

        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
          <Achievements />
          <Resume />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </div>
    </>
  )
}
