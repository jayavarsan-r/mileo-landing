import { useRef, useEffect } from 'react'

export function useParallax(speed = 0.25) {
  const outerRef = useRef(null)
  const innerRef = useRef(null)
  const rafRef  = useRef(null)

  useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return

    const update = () => {
      const rect  = outer.getBoundingClientRect()
      const inView = rect.bottom > 0 && rect.top < window.innerHeight
      if (inView) {
        const centre = rect.top + rect.height / 2 - window.innerHeight / 2
        inner.style.transform = `translateY(${centre * speed}px) translateZ(0)`
      }
      rafRef.current = null
    }

    const onScroll = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [speed])

  return [outerRef, innerRef]
}
