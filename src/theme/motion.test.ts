import { describe, expect, it } from 'vitest'
import { enterMotion } from './motion'

describe('reduced motion', () => {
  it('removes the entrance animation when requested', () => {
    expect(enterMotion(true).initial).toBe(false)
    expect(enterMotion(true).transition.duration).toBe(0)
    expect(enterMotion(false).initial).toEqual({ opacity: 0, y: 10 })
    expect(enterMotion(null).transition.duration).toBeGreaterThan(0)
  })
})
