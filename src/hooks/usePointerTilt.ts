import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import { prefersReducedMotion } from '../lib/motion'

export function usePointerTilt<T extends HTMLElement>(maxTilt = 6) {
  const ref = useRef<T | null>(null)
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
      node.style.setProperty('--rx', `${(-y * maxTilt).toFixed(2)}deg`)
      node.style.setProperty('--ry', `${(x * maxTilt).toFixed(2)}deg`)
      node.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`)
      node.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`)
    })
  }

  const onPointerLeave = (event: ReactPointerEvent<T>) => {
    const node = event.currentTarget
    if (frame.current !== null) cancelAnimationFrame(frame.current)
    node.style.setProperty('--rx', '0deg')
    node.style.setProperty('--ry', '0deg')
    node.style.setProperty('--mx', '50%')
    node.style.setProperty('--my', '50%')
  }

  return { ref, onPointerMove, onPointerLeave }
}
