import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { questions } from '../data/questions'
import { configureAnswerCount, emptyTimer, startTimer } from '../domain/timer'
import type { Question } from '../domain/types'
import { TimerScreen } from './TimerScreen'

const question: Question = questions[0]!

function props(overrides: Partial<Parameters<typeof TimerScreen>[0]> = {}) {
  return {
    question,
    timer: emptyTimer(),
    onBack: () => {},
    onAnswerCount: () => {},
    onStart: () => {},
    onPause: () => {},
    onResume: () => {},
    onReset: () => {},
    onContinue: () => {},
    ...overrides,
  }
}

describe('TimerScreen', () => {
  it('shows the long mode while the time is running', () => {
    const timer = startTimer(configureAnswerCount(emptyTimer(), 15), Date.now())
    render(<TimerScreen {...props({ timer })} />)
    expect(screen.getByText('15+ · 120 Sekunden')).toBeTruthy()
  })

  it('shows the short mode while the time is running', () => {
    const timer = startTimer(configureAnswerCount(emptyTimer(), 1), Date.now())
    render(<TimerScreen {...props({ timer })} />)
    expect(screen.getByText('1 bis 14 · 60 Sekunden')).toBeTruthy()
  })

  it('counts named answers with the optional button', () => {
    const timer = startTimer(configureAnswerCount(emptyTimer(), 1), Date.now())
    render(<TimerScreen {...props({ timer })} />)
    const counter = screen.getByRole('button', { name: /Antwort zählen/ })
    fireEvent.click(counter)
    fireEvent.click(counter)
    expect(screen.getByRole('button', { name: /aktuell 2/ })).toBeTruthy()
  })

  it('hides the counter before the start and resets it afterwards', () => {
    const runningTimer = startTimer(configureAnswerCount(emptyTimer(), 1), Date.now())
    const { rerender } = render(<TimerScreen {...props({ timer: runningTimer })} />)
    fireEvent.click(screen.getByRole('button', { name: /Antwort zählen/ }))

    rerender(<TimerScreen {...props({ timer: emptyTimer() })} />)
    expect(screen.queryByRole('button', { name: /Antwort zählen/ })).toBeNull()

    rerender(<TimerScreen {...props({ timer: startTimer(configureAnswerCount(emptyTimer(), 1), Date.now()) })} />)
    expect(screen.getByRole('button', { name: /aktuell 0/ })).toBeTruthy()
  })

  it('keeps the count visible but stops counting when the time is up', () => {
    const runningTimer = startTimer(configureAnswerCount(emptyTimer(), 1), Date.now())
    const { rerender } = render(<TimerScreen {...props({ timer: runningTimer })} />)
    fireEvent.click(screen.getByRole('button', { name: /Antwort zählen/ }))

    rerender(<TimerScreen {...props({ timer: { ...runningTimer, status: 'finished', remainingMs: 0, deadlineAt: null } })} />)
    const counter = screen.getByRole('button', { name: /aktuell 1/ })
    expect((counter as HTMLButtonElement).disabled).toBe(true)
  })
})
