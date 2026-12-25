import { useEffect, useState } from 'react'
import { quietButtonClass, solidButtonClass } from '../components/buttons'
import { DIFFICULTY_LABEL, type Question, type TimerState } from '../domain/types'
import { durationForAnswerCount, formatClock, parseAnswerCount, visibleRemaining } from '../domain/timer'

type TimerScreenProps = {
  question: Question
  timer: TimerState
  onBack: () => void
  onAnswerCount: (count: number) => void
  onClearAnswerCount: () => void
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onReset: () => void
}

export function TimerScreen({
  question,
  timer,
  onBack,
  onAnswerCount,
  onClearAnswerCount,
  onStart,
  onPause,
  onResume,
  onReset,
}: TimerScreenProps) {
  const [draft, setDraft] = useState(timer.answerCount?.toString() ?? '')
  const [now, setNow] = useState(() => Date.now())
  const locked = timer.status === 'running' || timer.status === 'paused'
  const parsed = parseAnswerCount(draft)
  const previewMs = parsed == null ? null : durationForAnswerCount(parsed)

  useEffect(() => {
    setDraft(timer.answerCount?.toString() ?? '')
  }, [timer.answerCount])

  useEffect(() => {
    if (timer.status !== 'running') return
    const id = window.setInterval(() => setNow(Date.now()), 200)
    return () => window.clearInterval(id)
  }, [timer.status, timer.deadlineAt])

  const remaining = visibleRemaining(timer, now)
  const draftInvalid = draft.trim() !== '' && parsed == null
  const draftReady = parsed != null && parsed === timer.answerCount && timer.durationMs != null
  const showLiveClock = timer.status === 'running' || timer.status === 'paused' || timer.status === 'finished'
  const clock = showLiveClock || draftReady ? formatClock(showLiveClock ? remaining : (timer.remainingMs ?? previewMs ?? 0)) : null

  function onDraft(value: string) {
    setDraft(value)
    if (locked) return
    if (value.trim() === '') {
      onClearAnswerCount()
      return
    }
    const count = parseAnswerCount(value)
    if (count == null) return
    onAnswerCount(count)
  }

  return (
    <div className="flex flex-1 flex-col">
      <button type="button" className="min-h-11 self-start rounded-full px-1 text-base font-semibold" onClick={onBack}>
        Zur Karte
      </button>
      <p className="mt-4 text-sm font-semibold tracking-[0.14em] text-muted uppercase">{DIFFICULTY_LABEL[question.difficulty]}</p>
      <h1 className="mt-2 font-display text-4xl leading-none">Herausforderung</h1>
      <p className="mt-3 text-base leading-relaxed">{question.text}</p>
      <label className="mt-6 grid gap-2 text-sm font-semibold" htmlFor="answer-count">
        Anzahl der Antworten
        <input
          id="answer-count"
          inputMode="numeric"
          autoComplete="off"
          enterKeyHint="done"
          disabled={locked}
          value={draft}
          onChange={(event) => onDraft(event.target.value)}
          className="min-h-14 rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-fg disabled:opacity-70"
        />
      </label>
      <p className="mt-2 text-sm leading-relaxed text-muted">1 bis 14 Antworten: 60 Sekunden. Ab 15 Antworten: 120 Sekunden.</p>
      {draftInvalid ? (
        <p className="mt-2 text-sm font-semibold text-hard-ink" role="alert">
          Gib eine ganze Zahl ab 1 ein.
        </p>
      ) : null}
      {draftReady && previewMs != null ? (
        <p className="mt-3 text-base font-semibold" role="status">
          Gewählte Zeit: {previewMs === 60_000 ? '60 Sekunden' : '120 Sekunden'}
        </p>
      ) : null}
      {!draftReady && !showLiveClock ? <p className="mt-3 text-base text-muted">Die Zeit startet erst mit Start.</p> : null}
      <p className="mt-6 text-center font-display text-7xl tabular-nums leading-none" aria-live="polite">
        {clock ?? '–:––'}
      </p>
      {timer.status === 'finished' ? (
        <p className="mt-4 text-center text-base leading-relaxed" role="status">
          Zeit ist um. Ob die Runde gilt, entscheidet ihr am Tisch. Die App vergibt keine Punkte.
        </p>
      ) : null}
      <div className="mt-auto grid gap-3 pt-6">
        {timer.status === 'idle' ? (
          <button type="button" className={solidButtonClass} onClick={onStart} disabled={!draftReady}>
            Start
          </button>
        ) : null}
        {timer.status === 'running' ? (
          <button type="button" className={solidButtonClass} onClick={onPause}>
            Pause
          </button>
        ) : null}
        {timer.status === 'paused' ? (
          <button type="button" className={solidButtonClass} onClick={onResume}>
            Weiter
          </button>
        ) : null}
        <button type="button" className={quietButtonClass} onClick={onReset} disabled={timer.answerCount == null}>
          Zurücksetzen
        </button>
      </div>
    </div>
  )
}
