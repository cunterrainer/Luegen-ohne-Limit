import { solidButtonClass } from '../components/buttons'
import { useLanguage } from '../i18n/LanguageProvider'

export function RecoveryScreen({
  reason,
  onNewGame,
  onSettings,
}: {
  reason: 'malformed' | 'unsupported-version'
  onNewGame: () => void
  onSettings: () => void
}) {
  const { t } = useLanguage()
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex justify-end">
        <button type="button" className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold" onClick={onSettings}>
          {t.settings}
        </button>
      </div>
      <h1 className="mt-8 font-display text-5xl leading-[0.95]">{t.recovery.title}</h1>
      <p className="mt-4 text-lg leading-relaxed">
        {reason === 'unsupported-version' ? t.recovery.newerVersion : t.recovery.damaged} {t.recovery.kept}
      </p>
      <div className="mt-auto pt-10">
        <button type="button" className={solidButtonClass} onClick={onNewGame}>
          {t.newGame}
        </button>
      </div>
    </div>
  )
}
