import { describe, expect, it } from 'vitest'
import {
  addName,
  assignOrder,
  emptyPlayers,
  loadPlayers,
  nextStarter,
  orderFor,
  parsePlayers,
  PLAYERS_STORAGE_KEY,
  removeName,
  reorderNames,
  savePlayers,
  type PlayersState,
} from './players'

const names = ['Anna', 'Tom', 'Lisa', 'Max']
const table: PlayersState = { ...emptyPlayers(), names }
const card = (questionId: string) => ({ gameId: 'game', questionId })

describe('players', () => {
  it('cleans names and refuses empty and repeated ones', () => {
    const first = addName(emptyPlayers(), '  Anna   Lena ')
    expect(first.status === 'added' && first.state.names).toEqual(['Anna Lena'])
    expect(addName(table, '   ').status).toBe('empty')
    expect(addName(table, 'anna').status).toBe('duplicate')
  })

  it('puts the starter first and everyone else exactly once', () => {
    for (let run = 0; run < 50; run += 1) {
      const order = orderFor(assignOrder(table, card('easy-01'), 'Lisa'), 'game', 'easy-01')!
      expect(order[0]).toBe('Lisa')
      expect([...order].sort()).toEqual([...names].sort())
    }
  })

  it('never puts the same person behind a starter twice in a row, but reaches everyone', () => {
    let state = table
    let previous: string | undefined
    const seen = new Set<string>()
    for (let run = 0; run < 200; run += 1) {
      state = assignOrder(state, card(`easy-${run}`), 'Anna')
      const follower = state.round!.order[1]!
      expect(follower).not.toBe(previous)
      previous = follower
      seen.add(follower)
    }
    expect(seen.size).toBe(3)
  })

  it('keeps the order for one card only and drops it when the names change', () => {
    const state = assignOrder(table, card('easy-01'), 'Tom')
    expect(orderFor(state, 'game', 'easy-01')).toEqual(state.round!.order)
    expect(orderFor(state, 'game', 'easy-02')).toBeNull()
    expect(orderFor(state, 'other', 'easy-01')).toBeNull()
    expect(orderFor(removeName(state, 'Max'), 'game', 'easy-01')).toBeNull()
  })

  it('moves clockwise within a game and keeps the starter for a swapped card', () => {
    const state = assignOrder(table, card('easy-01'), 'Max')
    expect(nextStarter(state, 'game', false)).toBe('Anna')
    expect(nextStarter(state, 'game', true)).toBe('Max')
    expect(nextStarter(state, 'other', false)).toBeNull()
    expect(nextStarter(table, 'game', false)).toBeNull()
    expect(nextStarter(removeName(state, 'Max'), 'game', false)).toBeNull()
  })

  it('changes the seating order without touching the current card', () => {
    const state = assignOrder(table, card('easy-01'), 'Tom')
    const moved = reorderNames(state, ['Tom', 'Max', 'Anna', 'Lisa'])
    expect(nextStarter(moved, 'game', false)).toBe('Max')
    expect(orderFor(moved, 'game', 'easy-01')).toEqual(state.round!.order)
    expect(reorderNames(state, ['Tom'])).toBe(state)
  })

  it('survives a reload and ignores damaged data', () => {
    const values = new Map<string, string>()
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => void values.set(key, value),
    }
    expect(loadPlayers(storage)).toEqual(emptyPlayers())
    const state = assignOrder(table, card('easy-01'), 'Tom')
    savePlayers(storage, state)
    expect(loadPlayers(storage)).toEqual(state)
    values.set(PLAYERS_STORAGE_KEY, '{broken')
    expect(loadPlayers(storage)).toEqual(emptyPlayers())
    expect(parsePlayers({ names: ['Anna'], round: { order: 3 }, followers: 'x' })).toEqual({ ...emptyPlayers(), names: ['Anna'] })
  })
})
