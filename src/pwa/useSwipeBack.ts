import { useEffect, useRef } from 'react'

export const BACK_SWIPE_MIN_X = 64

export function isBackSwipe(deltaX: number, deltaY: number): boolean {
  return deltaX >= BACK_SWIPE_MIN_X && deltaX > Math.abs(deltaY) * 1.5
}

export function useSwipeBack(onBack: (() => void) | null): void {
  const ref = useRef(onBack)
  ref.current = onBack

  useEffect(() => {
    let startX = 0
    let startY = 0
    const onStart = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (!touch) return
      startX = touch.clientX
      startY = touch.clientY
    }
    const onEnd = (event: TouchEvent) => {
      const touch = event.changedTouches[0]
      if (!touch || !ref.current) return
      if (isBackSwipe(touch.clientX - startX, touch.clientY - startY)) ref.current()
    }
    window.addEventListener('touchstart', onStart, { passive: true })
    window.addEventListener('touchend', onEnd, { passive: true })
    return () => {
      window.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchend', onEnd)
    }
  }, [])
}
