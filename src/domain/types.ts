export const DIFFICULTIES = ['easy', 'medium', 'hard'] as const

export type Difficulty = (typeof DIFFICULTIES)[number]

export type Question = {
  id: string
  text: string
  difficulty: Difficulty
}

export type ThemePreference = 'system' | 'light' | 'dark'

export type ResolvedTheme = 'light' | 'dark'

export type TimerStatus = 'idle' | 'running' | 'paused' | 'finished'

export type TimerState = {
  answerCount: number | null
  durationMs: number | null
  remainingMs: number | null
  status: TimerStatus
  deadlineAt: number | null
}

export type GameState = {
  schemaVersion: number
  gameId: string
  createdAt: number
  usedQuestionIds: Record<Difficulty, string[]>
  currentQuestionId: string | null
  currentDifficulty: Difficulty | null
  timer: TimerState
}

export const SCHEMA_VERSION = 1

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: 'Einfach',
  medium: 'Mittel',
  hard: 'Schwer',
}
