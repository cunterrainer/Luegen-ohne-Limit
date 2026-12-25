import { useEffect, useId, useRef } from 'react'
import { useLanguage } from '../i18n/LanguageProvider'

type ConfirmDialogProps = {
  title: string
  body: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({ title, body, confirmLabel, onConfirm, onCancel }: ConfirmDialogProps) {
  const { t } = useLanguage()
  const titleId = useId()
  const cancelRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    cancelRef.current?.focus()
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-[#202124]/55 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6 sm:items-center">
      <div role="dialog" aria-modal="true" aria-labelledby={titleId} className="w-full max-w-md rounded-3xl bg-surface p-5 text-fg shadow-xl">
        <h2 id={titleId} className="font-display text-3xl leading-tight">
          {title}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted">{body}</p>
        <div className="mt-6 grid gap-3">
          <button type="button" className="min-h-14 rounded-2xl bg-hard px-4 text-lg font-semibold text-hard-ink" onClick={onConfirm}>
            {confirmLabel}
          </button>
          <button
            ref={cancelRef}
            type="button"
            className="min-h-14 rounded-2xl border border-line px-4 text-lg font-semibold"
            onClick={onCancel}
          >
            {t.cancel}
          </button>
        </div>
      </div>
    </div>
  )
}
