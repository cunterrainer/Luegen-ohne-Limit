import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { DieFace } from '../components/DieFace'
import { solidButtonClass } from '../components/buttons'
import { remainingQuestions } from '../domain/deck'
import { difficultyForFace, rollDie } from '../domain/dice'
import { DIFFICULTIES, DIFFICULTY_LABEL, type Difficulty, type GameState } from '../domain/types'
import { pulse } from '../pwa/haptics'

const CARD_CLASS: Record<Difficulty, string> = {
  easy: 'bg-easy text-easy-ink',
  medium: 'bg-medium text-medium-ink',
  hard: 'bg-hard text-hard-ink',
}

type DifficultyScreenProps = {
  game: GameState
  onBack: () => void
  onSettings: () => void
  onDraw: (difficulty: Difficulty) => void
}

export function DifficultyScreen({ game, onBack, onSettings, onDraw }: DifficultyScreenProps) {
  const reduce = useReducedMotion() === true
  const [displayFace, setDisplayFace] = useState<number | null>(null)
  const [result, setResult] = useState<{ face: number; difficulty: Difficulty } | null>(null)
  const [rolling, setRolling] = useState(false)
  const rollTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (rollTimer.current != null) window.clearInterval(rollTimer.current)
    }
  }, [])

  function stopRoll() {
    if (rollTimer.current != null) {
      window.clearInterval(rollTimer.current)
      rollTimer.current = null
    }
    setRolling(false)
  }

  function roll() {
    const face = rollDie()
    const difficulty = difficultyForFace(face)
    if (!difficulty) return
    stopRoll()
    if (reduce) {
      setDisplayFace(face)
      setResult({ face, difficulty })
      pulse(12)
      return
    }
    setResult(null)
    setRolling(true)
    let ticks = 0
    rollTimer.current = window.setInterval(() => {
      ticks += 1
      if (ticks < 8) {
        setDisplayFace(rollDie())
        return
      }
      if (rollTimer.current != null) window.clearInterval(rollTimer.current)
      rollTimer.current = null
      setDisplayFace(face)
      setResult({ face, difficulty })
      setRolling(false)
      pulse(16)
    }, 80)
  }

  function choose(difficulty: Difficulty) {
    stopRoll()
    onDraw(difficulty)
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="min-h-11 rounded-full px-1 text-base font-semibold" onClick={onBack}>
          Zurück zur Übersicht
        </button>
        <button type="button" className="min-h-11 shrink-0 rounded-full border border-line px-4 text-sm font-semibold" onClick={onSettings}>
          Einstellungen
        </button>
      </div>
      <h1 className="mt-5 font-display text-4xl leading-none">Stufe wählen</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">Echter Würfel: würfle neben dem Telefon und tippe die Stufe an. Oder wähle direkt.</p>
      <div className="mt-5 grid gap-3">
        {DIFFICULTIES.map((difficulty) => {
          const remaining = remainingQuestions(game, difficulty).length
          const rolled = result?.difficulty === difficulty
          return (
            <button
              key={difficulty}
              type="button"
              className={`min-h-20 rounded-3xl px-5 py-4 text-left ${CARD_CLASS[difficulty]}`}
              onClick={() => choose(difficulty)}
            >
              <span className="block font-display text-3xl leading-none">{DIFFICULTY_LABEL[difficulty]}</span>
              <span className="mt-2 block text-sm font-semibold">
                Noch {remaining} {remaining === 1 ? 'Karte' : 'Karten'}
                {rolled ? ' · gewürfelt' : ''}
              </span>
            </button>
          )
        })}
      </div>
      <div className="mt-6 rounded-3xl border border-line bg-surface p-4">
        <div className="flex items-center gap-4">
          <motion.div animate={rolling && !reduce ? { rotate: [0, -10, 10, -6, 6, 0] } : { rotate: 0 }} transition={{ duration: reduce ? 0 : 0.55 }}>
            <DieFace face={displayFace} />
          </motion.div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold tracking-[0.14em] text-muted uppercase">Digital</p>
            <p className="mt-1 font-display text-3xl leading-none" aria-live="polite">
              {result ? `${result.face} · ${DIFFICULTY_LABEL[result.difficulty]}` : rolling ? '…' : 'Würfel'}
            </p>
          </div>
        </div>
        <div className="mt-4 grid gap-3">
          <button type="button" className={solidButtonClass} onClick={roll} disabled={rolling}>
            {rolling ? 'Der Würfel rollt' : 'Digital würfeln'}
          </button>
          {result ? (
            <button type="button" className={`min-h-14 rounded-2xl px-4 text-lg font-semibold ${CARD_CLASS[result.difficulty]}`} onClick={() => choose(result.difficulty)}>
              Karte ziehen
            </button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
