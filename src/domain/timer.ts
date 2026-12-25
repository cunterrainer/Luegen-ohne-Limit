import type { TimerState, TimerStatus } from './types'

export const SHORT_CHALLENGE_MS = 60_000
export const LONG_CHALLENGE_MS = 120_000

export function emptyTimer(): TimerState {
  return {
    answerCount: null,
    durationMs: null,
    remainingMs: null,
    status: 'idle',
    deadlineAt: null,
  }
}

export function parseAnswerCount(raw: string): number | null {
  const trimmed = raw.trim()
  if (!/^[0-9]+$/.test(trimmed)) return null
  const value = Number(trimmed)
  if (!Number.isSafeInteger(value) || value < 1) return null
  return value
}

export function durationForAnswerCount(count: number): number | null {
  if (!Number.isSafeInteger(count) || count < 1) return null
  return count <= 14 ? SHORT_CHALLENGE_MS : LONG_CHALLENGE_MS
}

export function configureAnswerCount(timer: TimerState, count: number): TimerState {
  const durationMs = durationForAnswerCount(count)
  if (durationMs == null) return timer
  if (timer.status === 'running' || timer.status === 'paused') return timer
  return {
    answerCount: count,
    durationMs,
    remainingMs: durationMs,
    status: 'idle',
    deadlineAt: null,
  }
}

export function startTimer(timer: TimerState, now: number): TimerState {
  if (timer.status !== 'idle') return timer
  if (timer.remainingMs == null || timer.remainingMs <= 0 || timer.durationMs == null) return timer
  return {
    ...timer,
    status: 'running',
    deadlineAt: now + timer.remainingMs,
  }
}

export function pauseTimer(timer: TimerState, now: number): TimerState {
  if (timer.status !== 'running' || timer.deadlineAt == null) return timer
  const remainingMs = Math.max(0, timer.deadlineAt - now)
  if (remainingMs <= 0) {
    return finishTimer(timer)
  }
  return {
    ...timer,
    remainingMs,
    status: 'paused',
    deadlineAt: null,
  }
}

export function resumeTimer(timer: TimerState, now: number): TimerState {
  if (timer.status !== 'paused') return timer
  if (timer.remainingMs == null || timer.remainingMs <= 0) return finishTimer(timer)
  return {
    ...timer,
    status: 'running',
    deadlineAt: now + timer.remainingMs,
  }
}

export function resetTimer(timer: TimerState): TimerState {
  if (timer.answerCount == null || timer.durationMs == null) return emptyTimer()
  return {
    answerCount: timer.answerCount,
    durationMs: timer.durationMs,
    remainingMs: timer.durationMs,
    status: 'idle',
    deadlineAt: null,
  }
}

export function reconcileTimer(timer: TimerState, now: number): TimerState {
  if (timer.status !== 'running' || timer.deadlineAt == null) return timer
  const remainingMs = timer.deadlineAt - now
  if (remainingMs <= 0) return finishTimer(timer)
  if (remainingMs === timer.remainingMs) return timer
  return { ...timer, remainingMs }
}

export function visibleRemaining(timer: TimerState, now: number): number {
  if (timer.status === 'running' && timer.deadlineAt != null) {
    return Math.max(0, timer.deadlineAt - now)
  }
  return Math.max(0, timer.remainingMs ?? 0)
}

export function displayedRemaining(timer: TimerState, now: number): number {
  const remaining = visibleRemaining(timer, now)
  if (timer.durationMs == null) return remaining
  return Math.min(timer.durationMs, remaining)
}

export function formatClock(ms: number): string {
  const safe = Number.isFinite(ms) ? Math.max(0, ms) : 0
  const totalSeconds = safe === 0 ? 0 : Math.ceil(safe / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

function finishTimer(timer: TimerState): TimerState {
  return {
    ...timer,
    remainingMs: 0,
    status: 'finished' satisfies TimerStatus,
    deadlineAt: null,
  }
}
