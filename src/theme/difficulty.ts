import type { Difficulty } from '../domain/types'

export const difficultyCardClass: Record<Difficulty, string> = {
  easy: 'bg-easy text-easy-ink',
  medium: 'bg-medium text-medium-ink',
  hard: 'bg-hard text-hard-ink',
}
