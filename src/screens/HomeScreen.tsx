import { motion, useReducedMotion } from 'motion/react'
import { quietButtonClass, solidButtonClass } from '../components/buttons'
import { enterMotion } from '../theme/motion'

type HomeScreenProps = {
  canContinue: boolean
  persistFailed: boolean
  onNewGame: () => void
  onContinue: () => void
  onSettings: () => void
  onGuide: () => void
}

export function HomeScreen({ canContinue, persistFailed, onNewGame, onContinue, onSettings, onGuide }: HomeScreenProps) {
  const motionProps = enterMotion(useReducedMotion())

  return (
    <motion.div className="flex flex-1 flex-col" {...motionProps} animate={{ opacity: 1, y: 0 }}>
      <div className="flex justify-end">
        <button type="button" className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold" onClick={onSettings}>
          Einstellungen
        </button>
      </div>
      <p className="mt-8 text-sm font-semibold tracking-[0.16em] text-muted uppercase">Partyspiel</p>
      <h1 className="mt-3 font-display text-[clamp(3.2rem,16vw,4.6rem)] leading-[0.88] tracking-tight">
        Lügen
        <br />
        ohne
        <br />
        Limit
      </h1>
      <p className="mt-6 max-w-[20rem] text-lg leading-relaxed">Eine Frage. Ein Würfel. Eine Herausforderung. Das iPhone wird einfach weitergegeben.</p>
      <p className="mt-3 max-w-[20rem] text-base leading-relaxed text-muted">Keine Spieler, keine Punkte. Die Wertung bleibt bei euch am Tisch.</p>
      {persistFailed ? (
        <p className="mt-4 text-sm leading-relaxed text-hard-ink" role="status">
          Der Spielstand konnte auf diesem Gerät nicht gespeichert werden.
        </p>
      ) : null}
      <div className="mt-auto grid gap-3 pt-10">
        {canContinue ? (
          <button type="button" className={solidButtonClass} onClick={onContinue}>
            Fortsetzen
          </button>
        ) : null}
        <button type="button" className={canContinue ? quietButtonClass : solidButtonClass} onClick={onNewGame}>
          Neues Spiel
        </button>
        <button type="button" className={quietButtonClass} onClick={onGuide}>
          Anleitung
        </button>
      </div>
    </motion.div>
  )
}
