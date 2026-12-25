import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { quietButtonClass, solidButtonClass } from '../components/buttons'
import type { Question, TimerState } from '../domain/types'
import { LONG_CHALLENGE_MS, SHORT_CHALLENGE_MS, displayedRemaining, formatClock } from '../domain/timer'
import { useLanguage } from '../i18n/LanguageProvider'
import { cueForSecond, cueLastSeconds, cueTimeUp, unlockTimerCue } from '../pwa/cues'
import { pulse } from '../pwa/haptics'

const SHORT_COUNT = 1
const LONG_COUNT = 15

type TimerScreenProps = {
  question: Question
  timer: TimerState
  onBack: () => void
  onAnswerCount: (count: number) => void
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onReset: () => void
  onContinue: () => void
}

export function TimerScreen({
  question,
  timer,
  onBack,
  onAnswerCount,
  onStart,
  onPause,
  onResume,
  onReset,
  onContinue,
}: TimerScreenProps) {
  const { t } = useLanguage()
  const [tick, setTick] = useState(0)
  const [namedCount, setNamedCount] = useState(0)
  const reduce = useReducedMotion() === true
  const seenSecond = useRef<number | null>(null)
  const finishedCued = useRef(false)
  const running = timer.status === 'running'
  const paused = timer.status === 'paused'
  const finished = timer.status === 'finished'
  const idle = timer.status === 'idle'
  const canCount = running || paused
  const showCounter = canCount || finished
  const remaining = displayedRemaining(timer, Date.now())
  const secondsLeft = running ? Math.ceil(remaining / 1000) : null
  const urgent = secondsLeft != null && secondsLeft <= 10
  const shortSelected = timer.durationMs === SHORT_CHALLENGE_MS
  const longSelected = timer.durationMs === LONG_CHALLENGE_MS
  const ready = idle && timer.durationMs != null
  const clock = ready || running || paused || finished ? formatClock(remaining) : null

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setTick((value) => value + 1), 200)
    return () => window.clearInterval(id)
  }, [running, timer.deadlineAt])
  void tick

  useEffect(() => {
    const unlock = () => unlockTimerCue()
    window.addEventListener('pointerdown', unlock)
    return () => window.removeEventListener('pointerdown', unlock)
  }, [])

  useEffect(() => {
    if (!running || secondsLeft == null) return
    if (seenSecond.current === null) {
      seenSecond.current = secondsLeft
      return
    }
    if (seenSecond.current === secondsLeft) return
    seenSecond.current = secondsLeft
    if (cueForSecond(secondsLeft) === 'tick') cueLastSeconds()
  }, [running, secondsLeft])

  useEffect(() => {
    if (idle) setNamedCount(0)
  }, [idle])

  useEffect(() => {
    if (finished && !finishedCued.current) {
      finishedCued.current = true
      cueTimeUp()
    }
    if (idle) {
      finishedCued.current = false
      seenSecond.current = null
    }
  }, [finished, idle])

  function start() {
    unlockTimerCue()
    onStart()
  }

  return (
    <div className="flex flex-1 flex-col">
      <button type="button" className="min-h-11 self-start rounded-full px-1 text-base font-semibold" onClick={onBack}>
        {t.timer.backToCard}
      </button>
      <p className="mt-4 text-sm font-semibold tracking-[0.14em] text-muted uppercase">{t.difficulty[question.difficulty]}</p>
      <h1 className="mt-2 font-display text-4xl leading-none">{t.timer.title}</h1>
      <p className="mt-3 text-base leading-relaxed">{question.text}</p>

      {idle ? (
        <div className="mt-6 grid grid-cols-2 gap-3" role="group" aria-label={t.timer.chooseTime}>
          <DurationButton selected={shortSelected} label={t.timer.shortRange} detail={t.timer.seconds(60)} onClick={() => onAnswerCount(SHORT_COUNT)} />
          <DurationButton selected={longSelected} label="15+" detail={t.timer.seconds(120)} onClick={() => onAnswerCount(LONG_COUNT)} />
        </div>
      ) : null}

      <div
        className={`mt-6 rounded-[2rem] px-4 py-5 text-center ${urgent ? 'timer-pulse bg-hard text-hard-ink' : ''} ${finished ? 'bg-hard text-hard-ink' : ''}`}
        role={urgent || finished ? 'alert' : 'status'}
        aria-live={urgent || finished ? 'assertive' : 'polite'}
      >
        {timer.durationMs != null ? (
          <p className="text-sm font-semibold tracking-[0.14em] uppercase">
            {shortSelected ? `${t.timer.shortRange} · ${t.timer.seconds(60)}` : `15+ · ${t.timer.seconds(120)}`}
          </p>
        ) : null}
        {secondsLeft != null && urgent ? <p className="mt-1 text-sm font-semibold tracking-[0.14em] uppercase">{t.timer.secondsLeft(secondsLeft)}</p> : null}
        {finished ? <p className="font-display text-5xl leading-none">{t.timeUp}</p> : null}
        <p className={`font-display tabular-nums leading-none ${finished ? 'mt-3 text-6xl' : 'text-7xl'}`}>{clock ?? '–:––'}</p>
      </div>

      {showCounter ? (
        <div className="mt-4 flex flex-1 flex-col gap-2">
          <motion.button
            type="button"
            disabled={!canCount}
            aria-label={t.timer.answersNow(namedCount)}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            onClick={() => {
              pulse(12)
              setNamedCount((count) => count + 1)
            }}
            className="flex min-h-44 flex-1 flex-col items-center justify-center gap-1 rounded-[2rem] bg-fg px-6 py-4 text-center text-bg shadow-[0_12px_28px_rgba(32,33,36,0.2)] disabled:opacity-60"
          >
            <span className="text-sm font-semibold tracking-[0.2em] uppercase opacity-80">{t.timer.answers}</span>
            <motion.span
              key={namedCount}
              initial={reduce || namedCount === 0 ? false : { scale: 1.4 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2 }}
              className="block font-display text-8xl leading-none tabular-nums"
            >
              {namedCount}
            </motion.span>
            <span className="text-sm font-semibold opacity-70">{t.timer.tapHint}</span>
          </motion.button>
          {namedCount > 0 && canCount ? (
            <button
              type="button"
              className="min-h-11 self-start rounded-full px-2 text-sm font-semibold text-muted"
              onClick={() => setNamedCount(0)}
            >
              {t.timer.resetCounter}
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="mt-auto grid gap-3 pt-6">
        {running || paused || finished ? (
          <button type="button" className={solidButtonClass} onClick={onContinue}>
            {t.timer.next}
          </button>
        ) : null}
        {idle ? (
          <button type="button" className={solidButtonClass} onClick={start} disabled={!ready}>
            {t.timer.start}
          </button>
        ) : null}
        {running ? (
          <button type="button" className={quietButtonClass} onClick={onPause}>
            {t.timer.pause}
          </button>
        ) : null}
        {paused ? (
          <button type="button" className={quietButtonClass} onClick={onResume}>
            {t.timer.resume}
          </button>
        ) : null}
        {idle || running || paused ? (
          <button type="button" className={quietButtonClass} onClick={onReset} disabled={timer.answerCount == null}>
            {t.timer.reset}
          </button>
        ) : null}
      </div>
    </div>
  )
}

function DurationButton({
  selected,
  label,
  detail,
  onClick,
}: {
  selected: boolean
  label: string
  detail: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-24 rounded-3xl border px-3 py-3 text-left ${selected ? 'border-fg bg-fg text-bg' : 'border-line bg-surface text-fg'}`}
    >
      <span className="block font-display text-4xl leading-none">{label}</span>
      <span className={`mt-2 block text-sm font-semibold ${selected ? 'text-bg' : 'text-muted'}`}>{detail}</span>
    </button>
  )
}
