import type { GameState } from '../domain/types'

export type ScreenName = 'home' | 'settings' | 'players' | 'difficulty' | 'question' | 'timer' | 'empty' | 'instructions'

export function continueScreen(game: GameState): ScreenName {
  const timerNeedsAttention =
    game.timer.answerCount != null &&
    (game.timer.status === 'running' || game.timer.status === 'paused' || game.timer.status === 'finished')
  if (timerNeedsAttention && game.currentQuestionId) return 'timer'
  if (game.currentQuestionId) return 'question'
  return 'difficulty'
}
