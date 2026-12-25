import type { Difficulty } from './types'

export function difficultyForFace(face: number): Difficulty | null {
  if (face === 1 || face === 2) return 'easy'
  if (face === 3 || face === 4) return 'medium'
  if (face === 5 || face === 6) return 'hard'
  return null
}

export function rollDie(rng: () => number = Math.random): number {
  const face = 1 + Math.floor(rng() * 6)
  return Math.min(6, Math.max(1, face))
}
