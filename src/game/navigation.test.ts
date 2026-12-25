import { describe, expect, it } from 'vitest'
import { createGame } from '../domain/deck'
import { configureAnswerCount, startTimer } from '../domain/timer'
import { continueScreen } from './navigation'

describe('continue screen', () => {
  it('restores the question, the timer, or difficulty selection', () => {
    const fresh = createGame()
    expect(continueScreen(fresh)).toBe('difficulty')
    const withCard = { ...fresh, currentQuestionId: 'easy-01', currentDifficulty: 'easy' as const }
    expect(continueScreen(withCard)).toBe('question')
    const running = {
      ...withCard,
      timer: startTimer(configureAnswerCount(fresh.timer, 3), 1_000),
    }
    expect(continueScreen(running)).toBe('timer')
  })
})
