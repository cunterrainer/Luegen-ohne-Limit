import { useEffect, useState } from 'react'
import { formatClock } from '../domain/timer'
import { useLanguage } from '../i18n/LanguageProvider'

export function TimerChip({ deadlineAt, onOpen }: { deadlineAt: number | null; onOpen: () => void }) {
  const { t } = useLanguage()
  const [now, setNow] = useState(() => Date.now())
  const running = deadlineAt != null

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setNow(Date.now()), 200)
    return () => window.clearInterval(id)
  }, [deadlineAt, running])

  const remaining = running ? Math.max(0, deadlineAt - now) : 0
  const urgent = running && remaining <= 10_000
  const label = !running ? t.timeUp : urgent ? t.lastSeconds : t.timeRunning

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`mb-4 flex min-h-14 w-full items-center justify-between rounded-2xl px-4 text-left ${urgent ? 'timer-pulse bg-hard text-hard-ink' : !running ? 'bg-hard text-hard-ink' : 'bg-fg text-bg'}`}
    >
      <span className="text-sm font-semibold">{label}</span>
      {running ? <span className="font-display text-2xl tabular-nums">{formatClock(remaining)}</span> : null}
    </button>
  )
}
