export const PLAYERS_STORAGE_KEY = 'luegen-ohne-limit.players'
export const MIN_PLAYERS_FOR_ORDER = 3
export const MAX_PLAYERS = 20
export const MAX_NAME_LENGTH = 20

export type TurnRound = {
  gameId: string
  questionId: string
  order: string[]
}

export type PlayersState = {
  /** In seating order, clockwise. */
  names: string[]
  round: TurnRound | null
  /** Who last came right after each starter, as [starter, follower]. */
  followers: Array<[string, string]>
}

export type AddNameResult =
  | { status: 'added'; state: PlayersState }
  | { status: 'empty' | 'duplicate' | 'full' }

export function emptyPlayers(): PlayersState {
  return { names: [], round: null, followers: [] }
}

function cleanName(input: string): string {
  return Array.from(input.trim().replace(/\s+/g, ' ')).slice(0, MAX_NAME_LENGTH).join('').trim()
}

export function addName(state: PlayersState, input: string): AddNameResult {
  const name = cleanName(input)
  if (!name) return { status: 'empty' }
  if (state.names.some((other) => other.toLowerCase() === name.toLowerCase())) return { status: 'duplicate' }
  if (state.names.length >= MAX_PLAYERS) return { status: 'full' }
  return { status: 'added', state: { ...state, names: [...state.names, name] } }
}

export function removeName(state: PlayersState, name: string): PlayersState {
  return {
    ...state,
    names: state.names.filter((other) => other !== name),
    followers: state.followers.filter((pair) => !pair.includes(name)),
  }
}

/** Changes the seating order only. The order of the current card stays as drawn. */
export function reorderNames(state: PlayersState, names: readonly string[]): PlayersState {
  const sameNames = names.length === state.names.length && state.names.every((name) => names.includes(name))
  return sameNames ? { ...state, names: [...names] } : state
}

export function assignOrder(
  state: PlayersState,
  card: { gameId: string; questionId: string },
  starter: string,
  rng: () => number = Math.random,
): PlayersState {
  if (!state.names.includes(starter)) return state
  const others = state.names.filter((name) => name !== starter)
  for (let index = others.length - 1; index > 0; index -= 1) {
    swap(others, index, Math.floor(rng() * (index + 1)))
  }
  const previous = state.followers.find(([name]) => name === starter)?.[1]
  if (others.length > 1 && others[0] === previous) {
    swap(others, 0, 1 + Math.floor(rng() * (others.length - 1)))
  }
  const follower = others[0]
  return {
    ...state,
    round: { ...card, order: [starter, ...others] },
    followers: follower
      ? [...state.followers.filter(([name]) => name !== starter), [starter, follower]]
      : state.followers,
  }
}

function swap(list: string[], a: number, b: number): void {
  const first = list[a]
  const second = list[b]
  if (first === undefined || second === undefined) return
  list[a] = second
  list[b] = first
}

/** The order for this card, or null if none was drawn yet or the names changed since. */
export function orderFor(state: PlayersState, gameId: string, questionId: string): string[] | null {
  const { round, names } = state
  if (!round || round.gameId !== gameId || round.questionId !== questionId) return null
  if (round.order.length !== names.length || !names.every((name) => round.order.includes(name))) return null
  return round.order
}

/**
 * Who starts the next card: clockwise after the last starter, or the same person
 * when the card is only swapped. Null if nobody has started in this game yet.
 */
export function nextStarter(state: PlayersState, gameId: string, swapped: boolean): string | null {
  const { round, names } = state
  if (!round || round.gameId !== gameId) return null
  const index = names.indexOf(round.order[0] ?? '')
  if (index < 0) return null
  return names[(index + (swapped ? 0 : 1)) % names.length] ?? null
}

export function loadPlayers(storage: Pick<Storage, 'getItem'>): PlayersState {
  try {
    return parsePlayers(JSON.parse(storage.getItem(PLAYERS_STORAGE_KEY) ?? 'null'))
  } catch {
    return emptyPlayers()
  }
}

export function savePlayers(storage: Pick<Storage, 'setItem'>, state: PlayersState): boolean {
  try {
    storage.setItem(PLAYERS_STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

function isStringList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

export function parsePlayers(value: unknown): PlayersState {
  if (!value || typeof value !== 'object') return emptyPlayers()
  const record = value as Record<string, unknown>
  if (!isStringList(record.names)) return emptyPlayers()

  let state = emptyPlayers()
  for (const name of record.names) {
    const result = addName(state, name)
    if (result.status === 'added') state = result.state
  }

  const followers = Array.isArray(record.followers)
    ? record.followers.filter((pair): pair is [string, string] => isStringList(pair) && pair.length === 2)
    : []
  const round = record.round as Partial<TurnRound> | null | undefined
  const validRound =
    round && typeof round.gameId === 'string' && typeof round.questionId === 'string' && isStringList(round.order)
      ? { gameId: round.gameId, questionId: round.questionId, order: round.order }
      : null
  return { names: state.names, round: validRound, followers }
}
