import { useEffect, useState } from 'react'
import { formatClock } from '../domain/timer'

export function TimerChip({ deadlineAt, onOpen }: { deadlineAt: number; onOpen: () => void }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 200)
    return () => window.clearInterval(id)
  }, [deadlineAt])

  const remaining = Math.max(0, deadlineAt - now)

  return (
    <button
      type="button"
      onClick={onOpen}
      className="mb-4 flex min-h-12 w-full items-center justify-between rounded-2xl bg-fg px-4 text-left text-bg"
    >
      <span className="text-sm font-semibold">Herausforderung läuft</span>
      <span className="font-display text-2xl tabular-nums">{formatClock(remaining)}</span>
    </button>
  )
}
