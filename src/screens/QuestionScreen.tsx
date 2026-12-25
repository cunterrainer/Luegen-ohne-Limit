import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { quietButtonClass, solidButtonClass } from '../components/buttons'
import type { Question } from '../domain/types'
import { useLanguage } from '../i18n/LanguageProvider'
import { difficultyCardClass as CARD_CLASS } from '../theme/difficulty'
import { enterMotion } from '../theme/motion'

type QuestionScreenProps = {
  question: Question
  remaining: number
  turnOrder: ReactNode
  onChallenge: () => void
  onDifficulty: () => void
  onHome: () => void
  onNext: () => void
}

export function QuestionScreen({ question, remaining, turnOrder, onChallenge, onDifficulty, onHome, onNext }: QuestionScreenProps) {
  const { t } = useLanguage()
  const motionProps = enterMotion(useReducedMotion())

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="min-h-11 rounded-full px-1 text-base font-semibold" onClick={onHome}>
          {t.toHome}
        </button>
        <button type="button" className="min-h-11 rounded-full px-1 text-base font-semibold" onClick={onDifficulty}>
          {t.toLevels}
        </button>
      </div>
      <motion.article
        key={question.id}
        {...motionProps}
        animate={{ opacity: 1, y: 0 }}
        className={`mt-5 flex min-h-[46vh] flex-col rounded-[2rem] px-5 py-6 shadow-[0_16px_40px_rgba(32,33,36,0.12)] ${CARD_CLASS[question.difficulty]}`}
      >
        <p className="text-sm font-semibold tracking-[0.14em] uppercase">{t.difficulty[question.difficulty]}</p>
        <h1 className="mt-4 font-display text-[clamp(1.7rem,7vw,2.35rem)] leading-snug">{question.text}</h1>
        <p className="mt-auto pt-8 text-sm font-semibold">
          {t.cardsLeftInLevel(remaining)}
        </p>
      </motion.article>
      {turnOrder}
      <div className="mt-auto grid gap-3 pt-5">
        <button type="button" className={solidButtonClass} onClick={onChallenge}>
          {t.toChallenge}
        </button>
        <button type="button" className={quietButtonClass} onClick={onNext}>
          {t.nextCard}
        </button>
      </div>
    </div>
  )
}
