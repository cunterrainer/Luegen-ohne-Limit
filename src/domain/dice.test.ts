import { describe, expect, it } from 'vitest'
import { difficultyForFace, rollDie } from './dice'

describe('dice', () => {
  it('maps every face to a difficulty', () => {
    expect(difficultyForFace(1)).toBe('easy')
    expect(difficultyForFace(2)).toBe('easy')
    expect(difficultyForFace(3)).toBe('medium')
    expect(difficultyForFace(4)).toBe('medium')
    expect(difficultyForFace(5)).toBe('hard')
    expect(difficultyForFace(6)).toBe('hard')
    expect(difficultyForFace(0)).toBeNull()
    expect(difficultyForFace(7)).toBeNull()
  })

  it('uses the supplied random source for the face', () => {
    expect(rollDie(() => 0)).toBe(1)
    expect(rollDie(() => 0.999)).toBe(6)
    expect(rollDie(() => 0.5)).toBe(4)
  })
})
