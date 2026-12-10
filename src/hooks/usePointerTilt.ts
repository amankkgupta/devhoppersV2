import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { prefersReducedMotion } from '../lib/motion'

export function usePointerTilt<T extends HTMLElement>(maxTilt: number) {
  const frame = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [])

  const onPointerMove = (event: ReactPointerEvent<T>) => {
    const node = event.currentTarget
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return

    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5

    if (frame.current !== null) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      frame.current = null
      node.style.setProperty('--rx', `${(-y * maxTilt).toFixed(2)}deg`)
      node.style.setProperty('--ry', `${(x * maxTilt).toFixed(2)}deg`)
    })
  }

  const onPointerLeave = (event: ReactPointerEvent<T>) => {
    const node = event.currentTarget
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current)
      frame.current = null
    }
    node.style.setProperty('--rx', '0deg')
    node.style.setProperty('--ry', '0deg')
  }

  return { onPointerMove, onPointerLeave }
}
