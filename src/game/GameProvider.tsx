import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { createGame, drawQuestion, hasProgress, type DrawResult } from '../domain/deck'
import { loadGame, saveGame } from '../domain/storage'
import {
  configureAnswerCount,
  emptyTimer,
  pauseTimer,
  reconcileTimer,
  resetTimer,
  resumeTimer,
  startTimer,
} from '../domain/timer'
import type { Difficulty, GameState, TimerState } from '../domain/types'

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

type GameContextValue = {
  hydrated: boolean
  game: GameState | null
  storageProblem: 'malformed' | 'unsupported-version' | null
  persistFailed: boolean
  progress: boolean
  startNewGame: () => void
  draw: (difficulty: Difficulty) => DrawResult
  setAnswerCount: (count: number) => void
  clearAnswerCount: () => void
  startTimer: () => void
  pauseTimer: () => void
  resumeTimer: () => void
  resetTimer: () => void
  clearTimer: () => void
}

const GameContext = createContext<GameContextValue | null>(null)

type GameProviderProps = {
  children: ReactNode
  storage?: StorageLike
  initialGame?: GameState | null
  hydrate?: boolean
}

export function GameProvider({
  children,
  storage = window.localStorage,
  initialGame = null,
  hydrate = true,
}: GameProviderProps) {
  const [game, setGame] = useState<GameState | null>(initialGame)
  const [hydrated, setHydrated] = useState(!hydrate)
  const [storageProblem, setStorageProblem] = useState<GameContextValue['storageProblem']>(null)
  const [persistFailed, setPersistFailed] = useState(false)
  const gameRef = useRef(game)
  gameRef.current = game

  useEffect(() => {
    if (!hydrate) return
    const result = loadGame(storage)
    if (result.status === 'ok') {
      setGame({ ...result.game, timer: reconcileTimer(result.game.timer, Date.now()) })
      setStorageProblem(null)
    } else if (result.status === 'invalid') {
      setGame(null)
      setStorageProblem(result.reason)
    } else {
      setGame(null)
      setStorageProblem(null)
    }
    setHydrated(true)
  }, [hydrate, storage])

  useEffect(() => {
    if (!hydrated || !game || storageProblem) return
    setPersistFailed(!saveGame(storage, game))
  }, [game, hydrated, storage, storageProblem])

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return
      setGame((current) => {
        if (!current) return current
        const timer = reconcileTimer(current.timer, Date.now())
        return timer === current.timer ? current : { ...current, timer }
      })
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [])

  useEffect(() => {
    if (game?.timer.status !== 'running' || game.timer.deadlineAt == null) return
    const deadlineAt = game.timer.deadlineAt
    let cancelled = false
    let id = 0
    const check = () => {
      if (cancelled) return
      if (Date.now() >= deadlineAt) {
        setGame((current) => {
          if (!current || current.timer.deadlineAt !== deadlineAt) return current
          const timer = reconcileTimer(current.timer, Date.now())
          return timer === current.timer ? current : { ...current, timer }
        })
        return
      }
      id = window.setTimeout(check, Math.min(1000, Math.max(0, deadlineAt - Date.now())))
    }
    id = window.setTimeout(check, Math.max(0, deadlineAt - Date.now()))
    return () => {
      cancelled = true
      window.clearTimeout(id)
    }
  }, [game?.timer.deadlineAt, game?.timer.status])

  const patchTimer = (update: (timer: TimerState, now: number) => TimerState) => {
    setGame((current) => {
      if (!current) return current
      const now = Date.now()
      const timer = update(reconcileTimer(current.timer, now), now)
      if (
        timer.status === current.timer.status &&
        timer.deadlineAt === current.timer.deadlineAt &&
        timer.remainingMs === current.timer.remainingMs &&
        timer.answerCount === current.timer.answerCount &&
        timer.durationMs === current.timer.durationMs
      ) {
        return current
      }
      return { ...current, timer }
    })
  }

  const value: GameContextValue = {
    hydrated,
    game,
    storageProblem,
    persistFailed,
    progress: game ? hasProgress(game) : false,
    startNewGame: () => {
      const next = createGame()
      setStorageProblem(null)
      setGame(next)
      setPersistFailed(!saveGame(storage, next))
    },
    draw: (difficulty) => {
      const current = gameRef.current ?? createGame()
      const result = drawQuestion(current, difficulty)
      if (result.state !== current) {
        setGame(result.state)
        gameRef.current = result.state
      }
      return result
    },
    setAnswerCount: (count) => patchTimer((timer) => configureAnswerCount(timer, count)),
    clearAnswerCount: () => {
      setGame((current) => {
        if (!current) return current
        if (current.timer.status === 'running' || current.timer.status === 'paused') return current
        return { ...current, timer: emptyTimer() }
      })
    },
    startTimer: () => patchTimer((timer, now) => startTimer(timer, now)),
    pauseTimer: () => patchTimer((timer, now) => pauseTimer(timer, now)),
    resumeTimer: () => patchTimer((timer, now) => resumeTimer(timer, now)),
    resetTimer: () => patchTimer((timer) => resetTimer(timer)),
    clearTimer: () => {
      setGame((current) => (current ? { ...current, timer: emptyTimer() } : current))
    },
  }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame(): GameContextValue {
  const value = useContext(GameContext)
  if (!value) throw new Error('useGame must be used within GameProvider')
  return value
}
