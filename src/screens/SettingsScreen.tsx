import { quietButtonClass } from '../components/buttons'
import { LanguageSelector, useLanguage } from '../i18n/LanguageProvider'
import { ThemeSelector } from '../theme/ThemeProvider'

type SettingsScreenProps = {
  onBack: () => void
  onNewGame: () => void
}

export function SettingsScreen({ onBack, onNewGame }: SettingsScreenProps) {
  const { t } = useLanguage()
  return (
    <div className="flex flex-1 flex-col">
      <button type="button" className="min-h-11 self-start rounded-full px-1 text-base font-semibold" onClick={onBack}>
        {t.toHome}
      </button>
      <div className="mt-6 grid gap-10">
        <LanguageSelector />
        <ThemeSelector />
      </div>
      <div className="mt-auto grid gap-3 pt-10">
        <h2 className="font-display text-3xl leading-none">{t.savedGame.title}</h2>
        <p className="text-sm leading-relaxed text-muted">{t.savedGame.text}</p>
        <button type="button" className={quietButtonClass} onClick={onNewGame}>
          {t.newGame}
        </button>
      </div>
    </div>
  )
}
