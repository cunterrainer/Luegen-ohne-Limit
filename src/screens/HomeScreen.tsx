import { motion, useReducedMotion } from 'motion/react'
import { quietButtonClass, solidButtonClass } from '../components/buttons'
import { useLanguage } from '../i18n/LanguageProvider'
import { enterMotion } from '../theme/motion'

type HomeScreenProps = {
  canContinue: boolean
  persistFailed: boolean
  onNewGame: () => void
  onContinue: () => void
  onSettings: () => void
  onGuide: () => void
  onPlayers: () => void
}

export function HomeScreen({ canContinue, persistFailed, onNewGame, onContinue, onSettings, onGuide, onPlayers }: HomeScreenProps) {
  const { t } = useLanguage()
  const motionProps = enterMotion(useReducedMotion())

  return (
    <motion.div className="flex flex-1 flex-col" {...motionProps} animate={{ opacity: 1, y: 0 }}>
      <div className="flex justify-end">
        <button type="button" className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold" onClick={onSettings}>
          {t.settings}
        </button>
      </div>
      <p className="mt-8 text-sm font-semibold tracking-[0.16em] text-muted uppercase">{t.home.kind}</p>
      <h1 className="mt-3 font-display text-[clamp(3.2rem,16vw,4.6rem)] leading-[0.88] tracking-tight">
        {t.home.titleLines[0]}
        <br />
        {t.home.titleLines[1]}
        <br />
        {t.home.titleLines[2]}
      </h1>
      <p className="mt-6 max-w-[20rem] text-lg leading-relaxed">{t.home.tagline}</p>
      {persistFailed ? (
        <p className="mt-4 text-sm leading-relaxed text-hard-ink" role="status">
          {t.home.persistFailed}
        </p>
      ) : null}
      <div className="mt-auto grid gap-3 pt-10">
        {canContinue ? (
          <button type="button" className={solidButtonClass} onClick={onContinue}>
            {t.home.continue}
          </button>
        ) : null}
        <button type="button" className={canContinue ? quietButtonClass : solidButtonClass} onClick={onNewGame}>
          {t.newGame}
        </button>
        <button type="button" className={quietButtonClass} onClick={onPlayers}>
          {t.players.open}
        </button>
        <button type="button" className={quietButtonClass} onClick={onGuide}>
          {t.guide.title}
        </button>
      </div>
    </motion.div>
  )
}
