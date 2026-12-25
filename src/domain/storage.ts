import { questionById } from '../data/questions'
import { SCHEMA_VERSION, type Difficulty, type GameState, type TimerState } from './types'
import { durationForAnswerCount, emptyTimer } from './timer'

export const GAME_STORAGE_KEY = 'luegen-ohne-limit.game'

export type LoadResult =
  | { status: 'empty' }
  | { status: 'ok'; game: GameState }
  | { status: 'invalid'; reason: 'malformed' | 'unsupported-version' }

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

export function loadGame(storage: Pick<Storage, 'getItem'>): LoadResult {
  let raw: string | null
  try {
    raw = storage.getItem(GAME_STORAGE_KEY)
  } catch {
    return { status: 'invalid', reason: 'malformed' }
  }
  if (raw == null || raw.trim() === '') return { status: 'empty' }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return { status: 'invalid', reason: 'malformed' }
  }
  return parseGame(parsed)
}

export function saveGame(storage: StorageLike, game: GameState): boolean {
  try {
    storage.setItem(GAME_STORAGE_KEY, JSON.stringify(game))
    return true
  } catch {
    return false
  }
}

export function parseGame(value: unknown): LoadResult {
  if (!value || typeof value !== 'object') return { status: 'invalid', reason: 'malformed' }
  const record = value as Record<string, unknown>
  if (record.schemaVersion !== SCHEMA_VERSION) {
    return { status: 'invalid', reason: typeof record.schemaVersion === 'number' ? 'unsupported-version' : 'malformed' }
  }
  if (typeof record.gameId !== 'string' || record.gameId.trim() === '') {
    return { status: 'invalid', reason: 'malformed' }
  }
  if (typeof record.createdAt !== 'number' || !Number.isFinite(record.createdAt)) {
    return { status: 'invalid', reason: 'malformed' }
  }

  const used = parseUsed(record.usedQuestionIds)
  if (!used) return { status: 'invalid', reason: 'malformed' }
  const timer = parseTimer(record.timer)
  if (!timer) return { status: 'invalid', reason: 'malformed' }

  let currentQuestionId: string | null
  if (record.currentQuestionId == null) currentQuestionId = null
  else if (typeof record.currentQuestionId === 'string' && record.currentQuestionId.trim() !== '') {
    currentQuestionId = record.currentQuestionId
  } else {
    return { status: 'invalid', reason: 'malformed' }
  }

  let currentDifficulty: Difficulty | null =
    record.currentDifficulty === 'easy' || record.currentDifficulty === 'medium' || record.currentDifficulty === 'hard'
      ? record.currentDifficulty
      : null
  if (record.currentDifficulty != null && currentDifficulty === null) {
    return { status: 'invalid', reason: 'malformed' }
  }

  if (currentQuestionId) {
    const question = questionById(currentQuestionId)
    if (!question) {
      currentQuestionId = null
      currentDifficulty = null
    } else {
      currentDifficulty = question.difficulty
      if (!used[question.difficulty].includes(question.id)) {
        used[question.difficulty] = [...used[question.difficulty], question.id]
      }
    }
  }

  const game: GameState = {
    schemaVersion: SCHEMA_VERSION,
    gameId: record.gameId,
    createdAt: record.createdAt,
    usedQuestionIds: used,
    currentQuestionId,
    currentDifficulty,
    timer,
  }
  return { status: 'ok', game }
}

function parseUsed(value: unknown): GameState['usedQuestionIds'] | null {
  if (!value || typeof value !== 'object') return null
  const record = value as Record<string, unknown>
  const easy = stringList(record.easy)
  const medium = stringList(record.medium)
  const hard = stringList(record.hard)
  if (!easy || !medium || !hard) return null
  return { easy, medium, hard }
}

function stringList(value: unknown): string[] | null {
  if (!Array.isArray(value) || !value.every((item) => typeof item === 'string')) return null
  const seen = new Set<string>()
  const result: string[] = []
  for (const id of value) {
    if (seen.has(id)) continue
    seen.add(id)
    result.push(id)
  }
  return result
}

function parseTimer(value: unknown): TimerState | null {
  if (!value || typeof value !== 'object') return null
  const record = value as Record<string, unknown>
  const status = record.status
  if (status !== 'idle' && status !== 'running' && status !== 'paused' && status !== 'finished') return null

  const answerCount = parseNullableNumber(record.answerCount)
  if (answerCount === undefined) return null
  if (answerCount !== null && (!Number.isSafeInteger(answerCount) || answerCount < 1)) return null

  const durationMs = parseNullableNumber(record.durationMs)
  if (durationMs === undefined) return null
  const remainingMs = parseNullableNumber(record.remainingMs)
  if (remainingMs === undefined || (remainingMs !== null && remainingMs < 0)) return null
  const deadlineAt = parseNullableNumber(record.deadlineAt)
  if (deadlineAt === undefined) return null

  let timer: TimerState = {
    answerCount,
    durationMs,
    remainingMs,
    status,
    deadlineAt: status === 'running' ? deadlineAt : null,
  }

  if (answerCount == null) {
    if (status === 'idle') return emptyTimer()
    return null
  }

  const expected = durationForAnswerCount(answerCount)
  if (expected == null) return null
  timer = { ...timer, durationMs: expected }

  if (timer.status === 'running' && timer.deadlineAt == null) {
    timer = {
      ...timer,
      status: timer.remainingMs && timer.remainingMs > 0 ? 'paused' : 'finished',
      remainingMs: timer.remainingMs && timer.remainingMs > 0 ? timer.remainingMs : 0,
      deadlineAt: null,
    }
  }

  if (timer.status === 'idle' && timer.remainingMs == null) {
    timer = { ...timer, remainingMs: timer.durationMs }
  }

  if (timer.status === 'finished') {
    timer = { ...timer, remainingMs: 0, deadlineAt: null }
  }

  return timer
}

function parseNullableNumber(value: unknown): number | null | undefined {
  if (value === null) return null
  if (typeof value === 'number' && Number.isFinite(value)) return value
  return undefined
}
