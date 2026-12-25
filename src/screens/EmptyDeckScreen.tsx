import { solidButtonClass } from '../components/buttons'
import { DIFFICULTY_LABEL, type Difficulty } from '../domain/types'

export function EmptyDeckScreen({
  difficulty,
  onChooseDifficulty,
  onShowLastCard,
}: {
  difficulty: Difficulty
  onChooseDifficulty: () => void
  onShowLastCard: (() => void) | null
}) {
  return (
    <div className="flex flex-1 flex-col">
      <p className="text-sm font-semibold tracking-[0.14em] text-muted uppercase">{DIFFICULTY_LABEL[difficulty]}</p>
      <h1 className="mt-3 font-display text-5xl leading-[0.95]">Alles gezogen</h1>
      <p className="mt-4 text-lg leading-relaxed">
        In {DIFFICULTY_LABEL[difficulty]} sind alle Karten schon gezogen. Andere Stufen sind davon nicht betroffen, und der Stapel wird nicht neu gemischt.
      </p>
      <div className="mt-auto grid gap-3 pt-10">
        <button type="button" className={solidButtonClass} onClick={onChooseDifficulty}>
          Andere Stufe wählen
        </button>
        {onShowLastCard ? (
          <button type="button" className="min-h-14 w-full rounded-2xl border border-line px-4 text-lg font-semibold" onClick={onShowLastCard}>
            Zurück zur letzten Karte
          </button>
        ) : null}
      </div>
    </div>
  )
}
