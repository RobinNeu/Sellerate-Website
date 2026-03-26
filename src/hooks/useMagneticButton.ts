import { useEffect, RefObject } from 'react'

export const useMagneticButton = (ref: RefObject<HTMLElement>, strength = 0.25) => {
  useEffect(() => {
    const btn = ref.current
    if (!btn) return

    const area = btn.closest('.hero-section') ||
      btn.closest('.checklist-section') ||
      document

    const handleMove = (e: MouseEvent) => {
      const rect = btn.getBoundingClientRect()
      const btnCenterX = rect.left + rect.width / 2
      const btnCenterY = rect.top + rect.height / 2
      const deltaX = e.clientX - btnCenterX
      const deltaY = e.clientY - btnCenterY
      const maxDist = 60
      const dist = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
      const clamped = Math.min(dist, maxDist)
      const ratio = dist === 0 ? 0 : clamped / dist
      const moveX = deltaX * ratio * strength
      const moveY = deltaY * ratio * strength
      btn.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`
    }

    const reset = () => {
      btn.style.transform = 'translate3d(0,0,0)'
    }

    area.addEventListener('mousemove', handleMove as any)
    area.addEventListener('mouseleave', reset as any)

    return () => {
      area.removeEventListener('mousemove', handleMove as any)
      area.removeEventListener('mouseleave', reset as any)
    }
  }, [ref, strength])
}

