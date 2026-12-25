import { describe, expect, it } from 'vitest'
import { questions } from '../data/questions'
import { createGame, drawQuestion } from './deck'
import { GAME_STORAGE_KEY, loadGame, parseGame, saveGame } from './storage'
import { configureAnswerCount, startTimer } from './timer'

function memory() {
  const values = new Map<string, string>()
  return {
    values,
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value)
    },
  }
}

describe('game storage', () => {
  it('round-trips a game and keeps a drawn card used', () => {
    const storage = memory()
    const drawn = drawQuestion(createGame(10, 'game-1'), 'easy', () => 0)
    expect(saveGame(storage, drawn.state)).toBe(true)
    const loaded = loadGame(storage)
    expect(loaded.status).toBe('ok')
    if (loaded.status !== 'ok') return
    expect(loaded.game.usedQuestionIds.easy).toContain(questions[0]?.id)
    expect(loaded.game.currentQuestionId).toBe(questions[0]?.id)
  })

  it('does not erase malformed or unsupported saves', () => {
    const storage = memory()
    storage.setItem(GAME_STORAGE_KEY, '{')
    expect(loadGame(storage)).toEqual({ status: 'invalid', reason: 'malformed' })
    expect(storage.getItem(GAME_STORAGE_KEY)).toBe('{')

    storage.setItem(GAME_STORAGE_KEY, JSON.stringify({ schemaVersion: 99, gameId: 'x' }))
    expect(loadGame(storage)).toEqual({ status: 'invalid', reason: 'unsupported-version' })
    expect(storage.getItem(GAME_STORAGE_KEY)).toContain('"schemaVersion":99')
  })

  it('repairs a current card that is missing from the used list', () => {
    const id = questions.find((question) => question.difficulty === 'medium')?.id
    expect(id).toBeTruthy()
    const parsed = parseGame({
      schemaVersion: 1,
      gameId: 'game-1',
      createdAt: 5,
      usedQuestionIds: { easy: [], medium: [], hard: [] },
      currentQuestionId: id,
      currentDifficulty: 'easy',
      timer: {
        answerCount: null,
        durationMs: null,
        remainingMs: null,
        status: 'idle',
        deadlineAt: null,
      },
    })
    expect(parsed.status).toBe('ok')
    if (parsed.status !== 'ok' || !id) return
    expect(parsed.game.currentDifficulty).toBe('medium')
    expect(parsed.game.usedQuestionIds.medium).toContain(id)
    expect(parsed.game.usedQuestionIds.easy).toEqual([])
  })

  it('keeps a running deadline so reload can reconcile it', () => {
    const storage = memory()
    const game = createGame(1, 'game-1')
    game.timer = startTimer(configureAnswerCount(game.timer, 15), 1_000)
    saveGame(storage, game)
    const loaded = loadGame(storage)
    expect(loaded.status).toBe('ok')
    if (loaded.status !== 'ok') return
    expect(loaded.game.timer.status).toBe('running')
    expect(loaded.game.timer.deadlineAt).toBe(121_000)
  })
})
