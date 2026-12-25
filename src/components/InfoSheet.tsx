import { useEffect, useId, useRef } from 'react'
import { useLanguage } from '../i18n/LanguageProvider'
import { quietButtonClass, solidButtonClass } from './buttons'

export function InfoSheet({
  title,
  paragraphs,
  onClose,
  onOpenGuide,
}: {
  title: string
  paragraphs: string[]
  onClose: () => void
  onOpenGuide: (() => void) | null
}) {
  const { t } = useLanguage()
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-30 flex items-end justify-center bg-[#202124]/55 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6 sm:items-center">
      <div role="dialog" aria-modal="true" aria-labelledby={titleId} className="grid max-h-[85dvh] w-full max-w-md gap-4 overflow-y-auto rounded-3xl bg-surface p-5 text-fg shadow-xl">
        <h2 id={titleId} className="font-display text-3xl leading-tight">
          {title}
        </h2>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed">
            {paragraph}
          </p>
        ))}
        {onOpenGuide ? (
          <button type="button" className={solidButtonClass} onClick={onOpenGuide}>
            {t.fullGuide}
          </button>
        ) : null}
        <button ref={closeRef} type="button" className={quietButtonClass} onClick={onClose}>
          {t.close}
        </button>
      </div>
    </div>
  )
}
