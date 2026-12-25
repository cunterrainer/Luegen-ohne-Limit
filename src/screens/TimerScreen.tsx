import { useEffect, useRef, useState } from 'react'
import { quietButtonClass, solidButtonClass } from '../components/buttons'
import { DIFFICULTY_LABEL, type Question, type TimerState } from '../domain/types'
import { LONG_CHALLENGE_MS, SHORT_CHALLENGE_MS, displayedRemaining, formatClock } from '../domain/timer'
import { cueForSecond, cueLastSeconds, cueTimeUp, unlockTimerCue } from '../pwa/cues'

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
  const [tick, setTick] = useState(0)
  const seenSecond = useRef<number | null>(null)
  const finishedCued = useRef(false)
  const running = timer.status === 'running'
  const paused = timer.status === 'paused'
  const finished = timer.status === 'finished'
  const idle = timer.status === 'idle'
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
        Zurück zur Karte
      </button>
      <p className="mt-4 text-sm font-semibold tracking-[0.14em] text-muted uppercase">{DIFFICULTY_LABEL[question.difficulty]}</p>
      <h1 className="mt-2 font-display text-4xl leading-none">Herausforderung</h1>
      <p className="mt-3 text-base leading-relaxed">{question.text}</p>

      {idle ? (
        <div className="mt-6 grid grid-cols-2 gap-3" role="group" aria-label="Zeit wählen">
          <DurationButton selected={shortSelected} label="1 bis 14" detail="60 Sekunden" onClick={() => onAnswerCount(SHORT_COUNT)} />
          <DurationButton selected={longSelected} label="15 oder mehr" detail="120 Sekunden" onClick={() => onAnswerCount(LONG_COUNT)} />
        </div>
      ) : null}

      <div
        className={`mt-6 rounded-[2rem] px-4 py-5 text-center ${urgent ? 'timer-pulse bg-hard text-hard-ink' : ''} ${finished ? 'bg-hard text-hard-ink' : ''}`}
        role={urgent || finished ? 'alert' : 'status'}
        aria-live={urgent || finished ? 'assertive' : 'polite'}
      >
        {urgent ? <p className="text-sm font-semibold tracking-[0.14em] uppercase">Noch {secondsLeft} Sekunden</p> : null}
        {finished ? <p className="font-display text-5xl leading-none">Zeit ist um</p> : null}
        <p className={`font-display tabular-nums leading-none ${finished ? 'mt-3 text-6xl' : 'text-7xl'}`}>{clock ?? '–:––'}</p>
      </div>

      <div className="mt-auto grid gap-3 pt-6">
        {running || paused || finished ? (
          <button type="button" className={solidButtonClass} onClick={onContinue}>
            Runde beenden
          </button>
        ) : null}
        {idle ? (
          <button type="button" className={solidButtonClass} onClick={start} disabled={!ready}>
            Start
          </button>
        ) : null}
        {running ? (
          <button type="button" className={quietButtonClass} onClick={onPause}>
            Pause
          </button>
        ) : null}
        {paused ? (
          <button type="button" className={quietButtonClass} onClick={onResume}>
            Weiter
          </button>
        ) : null}
        {idle || running || paused ? (
          <button type="button" className={quietButtonClass} onClick={onReset} disabled={timer.answerCount == null}>
            Zurücksetzen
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
