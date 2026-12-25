import { questions as defaultCatalog } from '../data/questions'
import { createId } from './id'
import { emptyTimer } from './timer'
import { SCHEMA_VERSION, type Difficulty, type GameState, type Question } from './types'

export type DrawResult =
  | { status: 'drawn'; question: Question; state: GameState }
  | { status: 'exhausted'; difficulty: Difficulty; state: GameState }

export function createGame(now = Date.now(), gameId = createId()): GameState {
  return {
    schemaVersion: SCHEMA_VERSION,
    gameId,
    createdAt: now,
    usedQuestionIds: { easy: [], medium: [], hard: [] },
    currentQuestionId: null,
    currentDifficulty: null,
    timer: emptyTimer(),
  }
}

export function hasProgress(game: GameState): boolean {
  if (game.currentQuestionId) return true
  if (game.timer.status !== 'idle' || game.timer.answerCount != null) return true
  return (
    game.usedQuestionIds.easy.length > 0 ||
    game.usedQuestionIds.medium.length > 0 ||
    game.usedQuestionIds.hard.length > 0
  )
}

export function remainingQuestions(
  state: GameState,
  difficulty: Difficulty,
  catalog: readonly Question[] = defaultCatalog,
): Question[] {
  const used = new Set(state.usedQuestionIds[difficulty])
  return catalog.filter((question) => question.difficulty === difficulty && !used.has(question.id))
}

export function drawQuestion(
  state: GameState,
  difficulty: Difficulty,
  rng: () => number = Math.random,
  catalog: readonly Question[] = defaultCatalog,
): DrawResult {
  const remaining = remainingQuestions(state, difficulty, catalog)
  if (remaining.length === 0) {
    return { status: 'exhausted', difficulty, state }
  }
  const index = Math.min(remaining.length - 1, Math.max(0, Math.floor(rng() * remaining.length)))
  const question = remaining[index]
  if (!question) return { status: 'exhausted', difficulty, state }
  return {
    status: 'drawn',
    question,
    state: {
      ...state,
      usedQuestionIds: {
        ...state.usedQuestionIds,
        [difficulty]: [...state.usedQuestionIds[difficulty], question.id],
      },
      currentQuestionId: question.id,
      currentDifficulty: difficulty,
      timer: emptyTimer(),
    },
  }
}
