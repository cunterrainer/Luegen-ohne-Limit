import { describe, expect, it } from 'vitest'
import { isBackSwipe } from './useSwipeBack'

describe('back swipe', () => {
  it('accepts a clear right swipe', () => {
    expect(isBackSwipe(80, 10)).toBe(true)
    expect(isBackSwipe(64, 0)).toBe(true)
    expect(isBackSwipe(200, 80)).toBe(true)
  })

  it('rejects short, left and mostly vertical swipes', () => {
    expect(isBackSwipe(40, 0)).toBe(false)
    expect(isBackSwipe(-80, 0)).toBe(false)
    expect(isBackSwipe(70, 60)).toBe(false)
    expect(isBackSwipe(0, 120)).toBe(false)
  })
})
