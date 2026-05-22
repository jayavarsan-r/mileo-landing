import { useEffect } from 'react'
import { gsap } from 'gsap'

export function useMouseParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.innerWidth < 768) return

    const root = document.documentElement
    const xTo = gsap.quickTo(root, '--mx', { duration: 0.6, ease: 'power2.out' })
    const yTo = gsap.quickTo(root, '--my', { duration: 0.6, ease: 'power2.out' })

    const onMove = (e) => {
      xTo((e.clientX / window.innerWidth  - 0.5) * 24)
      yTo((e.clientY / window.innerHeight - 0.5) * 16)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
}
