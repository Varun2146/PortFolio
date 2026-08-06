import { useEffect, useRef } from 'react'

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return

    let x = 0
    let y = 0
    let raf: number

    const handleMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
    }

    const render = () => {
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x - 200}px, ${y - 200}px, 0)`
      }
      raf = requestAnimationFrame(render)
    }

    window.addEventListener('pointermove', handleMove)
    raf = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[400px] w-[400px] rounded-full opacity-[0.15] blur-[100px] md:block"
      style={{ background: 'radial-gradient(circle, #2563EB, transparent 70%)' }}
      aria-hidden="true"
    />
  )
}
