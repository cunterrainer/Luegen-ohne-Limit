import { solidButtonClass } from '../components/buttons'

export function RecoveryScreen({
  reason,
  onNewGame,
  onSettings,
}: {
  reason: 'malformed' | 'unsupported-version'
  onNewGame: () => void
  onSettings: () => void
}) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex justify-end">
        <button type="button" className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold" onClick={onSettings}>
          Einstellungen
        </button>
      </div>
      <h1 className="mt-8 font-display text-5xl leading-[0.95]">Spielstand unlesbar</h1>
      <p className="mt-4 text-lg leading-relaxed">
        {reason === 'unsupported-version'
          ? 'Der gespeicherte Spielstand kommt aus einer Version, die diese App nicht öffnen kann.'
          : 'Der gespeicherte Spielstand ist beschädigt.'}{' '}
        Er bleibt liegen, bis du ein neues Spiel startest.
      </p>
      <div className="mt-auto pt-10">
        <button type="button" className={solidButtonClass} onClick={onNewGame}>
          Neues Spiel
        </button>
      </div>
    </div>
  )
}
