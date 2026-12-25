import { useState } from 'react'
import {
  addName,
  assignOrder,
  loadPlayers,
  orderFor,
  removeName,
  reorderNames,
  savePlayers,
  type AddNameResult,
  type PlayersState,
} from '../domain/players'

export function usePlayers() {
  const [players, setPlayers] = useState<PlayersState>(() => loadPlayers(window.localStorage))

  const [beforeChange, setBeforeChange] = useState<PlayersState | null>(null)

  function update(next: PlayersState, undoTo: PlayersState | null = null) {
    setPlayers(next)
    setBeforeChange(undoTo)
    savePlayers(window.localStorage, next)
  }

  return {
    players,
    add: (input: string): AddNameResult['status'] => {
      const result = addName(players, input)
      if (result.status === 'added') update(result.state)
      return result.status
    },
    remove: (name: string) => update(removeName(players, name)),
    reorder: (names: readonly string[]) => update(reorderNames(players, names)),
    chooseStarter: (gameId: string, questionId: string, starter: string) =>
      update(assignOrder(players, { gameId, questionId }, starter)),
    /** Like chooseStarter, but by hand on the current card, so a stray tap can be undone. */
    changeStarter: (gameId: string, questionId: string, starter: string) =>
      update(
        assignOrder(players, { gameId, questionId }, starter),
        orderFor(players, gameId, questionId) ? players : null,
      ),
    undoChange: beforeChange ? () => update(beforeChange) : null,
  }
}
