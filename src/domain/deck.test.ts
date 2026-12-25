import { describe, expect, it } from 'vitest'
import { createGame, drawQuestion, hasProgress, remainingQuestions } from './deck'
import type { Question } from './types'

const catalog: Question[] = [
  { id: 'easy-01', difficulty: 'easy', text: 'A' },
  { id: 'easy-02', difficulty: 'easy', text: 'B' },
  { id: 'medium-01', difficulty: 'medium', text: 'C' },
  { id: 'hard-01', difficulty: 'hard', text: 'D' },
]

describe('deck', () => {
  it('draws without replacement and keeps the card used', () => {
    const first = drawQuestion(createGame(1, 'game'), 'easy', () => 0, catalog)
    expect(first.status).toBe('drawn')
    if (first.status !== 'drawn') return
    expect(first.question.id).toBe('easy-01')
    expect(first.state.usedQuestionIds.easy).toEqual(['easy-01'])
    expect(first.state.currentQuestionId).toBe('easy-01')

    const second = drawQuestion(first.state, 'easy', () => 0, catalog)
    expect(second.status).toBe('drawn')
    if (second.status !== 'drawn') return
    expect(second.question.id).toBe('easy-02')
    expect(second.state.usedQuestionIds.easy).toEqual(['easy-01', 'easy-02'])
  })

  it('reports exhaustion without touching the other difficulties', () => {
    let state = createGame(1, 'game')
    state = drawQuestion(state, 'easy', () => 0, catalog).state
    state = drawQuestion(state, 'easy', () => 0, catalog).state
    const mediumBefore = state.usedQuestionIds.medium
    const hardBefore = state.usedQuestionIds.hard
    const exhausted = drawQuestion(state, 'easy', () => 0, catalog)
    expect(exhausted.status).toBe('exhausted')
    expect(exhausted.state).toBe(state)
    expect(exhausted.state.usedQuestionIds.medium).toBe(mediumBefore)
    expect(exhausted.state.usedQuestionIds.hard).toBe(hardBefore)
    expect(remainingQuestions(state, 'medium', catalog).map((question) => question.id)).toEqual(['medium-01'])
  })

  it('resets used cards only when a new game is created', () => {
    const drawn = drawQuestion(createGame(1, 'game'), 'hard', () => 0, catalog)
    expect(hasProgress(drawn.state)).toBe(true)
    const fresh = createGame(2, 'next')
    expect(fresh.usedQuestionIds).toEqual({ easy: [], medium: [], hard: [] })
    expect(fresh.currentQuestionId).toBeNull()
    expect(fresh.timer.status).toBe('idle')
    expect(hasProgress(fresh)).toBe(false)
  })
})
