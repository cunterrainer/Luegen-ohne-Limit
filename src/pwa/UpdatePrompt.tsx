import { useRegisterSW } from 'virtual:pwa-register/react'
import { useLanguage } from '../i18n/LanguageProvider'

export function UpdatePrompt() {
  const { t } = useLanguage()
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW()

  if (!needRefresh) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-5 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto grid w-full max-w-md gap-3 rounded-3xl border border-line bg-surface p-4 text-fg shadow-xl">
        <p className="text-base leading-relaxed">{t.update.text}</p>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" className="min-h-12 rounded-2xl bg-fg px-3 font-semibold text-bg" onClick={() => updateServiceWorker(true)}>
            {t.update.reload}
          </button>
          <button type="button" className="min-h-12 rounded-2xl border border-line px-3 font-semibold" onClick={() => setNeedRefresh(false)}>
            {t.update.later}
          </button>
        </div>
      </div>
    </div>
  )
}
