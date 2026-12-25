import { quietButtonClass } from '../components/buttons'
import { ThemeSelector } from '../theme/ThemeProvider'

type SettingsScreenProps = {
  onBack: () => void
  onNewGame: () => void
}

export function SettingsScreen({ onBack, onNewGame }: SettingsScreenProps) {
  return (
    <div className="flex flex-1 flex-col">
      <button type="button" className="min-h-11 self-start rounded-full px-1 text-base font-semibold" onClick={onBack}>
        Zurück zur Übersicht
      </button>
      <div className="mt-6">
        <ThemeSelector />
      </div>
      <div className="mt-auto grid gap-3 pt-10">
        <h2 className="font-display text-3xl leading-none">Spielstand</h2>
        <p className="text-sm leading-relaxed text-muted">Das legt alle gezogenen Karten zurück und entfernt die aktuelle Frage. Spieler oder Punkte gibt es hier nicht.</p>
        <button type="button" className={quietButtonClass} onClick={onNewGame}>
          Neues Spiel
        </button>
      </div>
    </div>
  )
}
