import { describe, expect, it } from 'vitest'
import { cueForSecond } from './cues'

describe('timer cues', () => {
  it('ticks only for the last five seconds and marks zero as done', () => {
    expect(cueForSecond(11)).toBeNull()
    expect(cueForSecond(10)).toBeNull()
    expect(cueForSecond(6)).toBeNull()
    expect(cueForSecond(5)).toBe('tick')
    expect(cueForSecond(1)).toBe('tick')
    expect(cueForSecond(0)).toBe('done')
  })
})
