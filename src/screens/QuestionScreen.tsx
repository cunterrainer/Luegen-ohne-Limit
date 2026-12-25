import { motion, useReducedMotion } from 'motion/react'
import { quietButtonClass, solidButtonClass } from '../components/buttons'
import { DIFFICULTY_LABEL, type Difficulty, type Question } from '../domain/types'
import { enterMotion } from '../theme/motion'

const CARD_CLASS: Record<Difficulty, string> = {
  easy: 'bg-easy text-easy-ink',
  medium: 'bg-medium text-medium-ink',
  hard: 'bg-hard text-hard-ink',
}

type QuestionScreenProps = {
  question: Question
  remaining: number
  onChallenge: () => void
  onDifficulty: () => void
  onHome: () => void
  onNext: () => void
}

export function QuestionScreen({ question, remaining, onChallenge, onDifficulty, onHome, onNext }: QuestionScreenProps) {
  const motionProps = enterMotion(useReducedMotion())

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="min-h-11 rounded-full px-1 text-base font-semibold" onClick={onHome}>
          Zur Startseite
        </button>
        <button type="button" className="min-h-11 rounded-full px-1 text-base font-semibold" onClick={onDifficulty}>
          Zur Stufenauswahl
        </button>
      </div>
      <motion.article
        key={question.id}
        {...motionProps}
        animate={{ opacity: 1, y: 0 }}
        className={`mt-5 flex min-h-[46vh] flex-col rounded-[2rem] px-5 py-6 shadow-[0_16px_40px_rgba(32,33,36,0.12)] ${CARD_CLASS[question.difficulty]}`}
      >
        <p className="text-sm font-semibold tracking-[0.14em] uppercase">{DIFFICULTY_LABEL[question.difficulty]}</p>
        <h1 className="mt-4 font-display text-[clamp(1.7rem,7vw,2.35rem)] leading-snug">{question.text}</h1>
        <p className="mt-auto pt-8 text-sm font-semibold">
          {remaining} {remaining === 1 ? 'Karte' : 'Karten'} übrig in dieser Stufe
        </p>
      </motion.article>
      <div className="mt-auto grid gap-3 pt-5">
        <button type="button" className={solidButtonClass} onClick={onChallenge}>
          Zur Herausforderung
        </button>
        <button type="button" className={quietButtonClass} onClick={onNext}>
          Nächste Karte
        </button>
      </div>
    </div>
  )
}
