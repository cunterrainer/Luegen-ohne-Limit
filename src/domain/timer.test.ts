import { describe, expect, it } from 'vitest'
import {
  configureAnswerCount,
  displayedRemaining,
  durationForAnswerCount,
  emptyTimer,
  formatClock,
  parseAnswerCount,
  pauseTimer,
  reconcileTimer,
  resetTimer,
  resumeTimer,
  startTimer,
} from './timer'

describe('timer thresholds', () => {
  it('uses 60 seconds through 14 and 120 seconds from 15', () => {
    expect(durationForAnswerCount(1)).toBe(60_000)
    expect(durationForAnswerCount(14)).toBe(60_000)
    expect(durationForAnswerCount(15)).toBe(120_000)
    expect(durationForAnswerCount(40)).toBe(120_000)
  })

  it('rejects empty, zero, negative, fractional and non-numeric counts', () => {
    expect(parseAnswerCount('')).toBeNull()
    expect(parseAnswerCount('  ')).toBeNull()
    expect(parseAnswerCount('0')).toBeNull()
    expect(parseAnswerCount('-3')).toBeNull()
    expect(parseAnswerCount('1.5')).toBeNull()
    expect(parseAnswerCount('15abc')).toBeNull()
    expect(parseAnswerCount('1e2')).toBeNull()
    expect(durationForAnswerCount(0)).toBeNull()
    expect(durationForAnswerCount(1.5)).toBeNull()
    expect(durationForAnswerCount(Number.NaN)).toBeNull()
  })
})

describe('timer controls', () => {
  it('does not start until start is called, then pauses, resumes, resets and expires', () => {
    const configured = configureAnswerCount(emptyTimer(), 14)
    expect(configured.status).toBe('idle')
    expect(configured.durationMs).toBe(60_000)
    expect(configured.deadlineAt).toBeNull()

    const started = startTimer(configured, 1_000)
    expect(started.status).toBe('running')
    expect(started.deadlineAt).toBe(61_000)

    const paused = pauseTimer(started, 16_000)
    expect(paused.status).toBe('paused')
    expect(paused.deadlineAt).toBeNull()
    expect(paused.remainingMs).toBe(45_000)

    const resumed = resumeTimer(paused, 20_000)
    expect(resumed.status).toBe('running')
    expect(resumed.deadlineAt).toBe(65_000)

    const reset = resetTimer(resumed)
    expect(reset.status).toBe('idle')
    expect(reset.answerCount).toBe(14)
    expect(reset.remainingMs).toBe(60_000)
    expect(reset.deadlineAt).toBeNull()

    const again = startTimer(reset, 100)
    const finished = reconcileTimer(again, 100 + 60_000)
    expect(finished.status).toBe('finished')
    expect(finished.remainingMs).toBe(0)
    expect(finished.deadlineAt).toBeNull()
    expect(startTimer(finished, 999)).toBe(finished)
  })

  it('reconciles a deadline that elapsed while the app was suspended', () => {
    const running = startTimer(configureAnswerCount(emptyTimer(), 15), 0)
    const finished = reconcileTimer(running, 120_000)
    expect(finished.status).toBe('finished')
    expect(finished.remainingMs).toBe(0)
    const partial = reconcileTimer(running, 30_000)
    expect(partial.status).toBe('running')
    expect(partial.deadlineAt).toBe(120_000)
    expect(partial.remainingMs).toBe(90_000)
  })

  it('formats the clock without showing zero early', () => {
    expect(formatClock(60_000)).toBe('1:00')
    expect(formatClock(1)).toBe('0:01')
    expect(formatClock(0)).toBe('0:00')
  })

  it('never shows more than the chosen duration when the clock sample is old', () => {
    const started = startTimer(configureAnswerCount(emptyTimer(), 14), 10_000)
    expect(displayedRemaining(started, 5_000)).toBe(60_000)
    expect(formatClock(displayedRemaining(started, 5_000))).toBe('1:00')
    const long = startTimer(configureAnswerCount(emptyTimer(), 15), 20_000)
    expect(formatClock(displayedRemaining(long, 0))).toBe('2:00')
  })
})
