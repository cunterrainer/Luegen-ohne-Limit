import { solidButtonClass } from '../components/buttons'
import type { Difficulty } from '../domain/types'
import { useLanguage } from '../i18n/LanguageProvider'

export function EmptyDeckScreen({
  difficulty,
  onChooseDifficulty,
  onShowLastCard,
}: {
  difficulty: Difficulty
  onChooseDifficulty: () => void
  onShowLastCard: (() => void) | null
}) {
  const { t } = useLanguage()
  return (
    <div className="flex flex-1 flex-col">
      <p className="text-sm font-semibold tracking-[0.14em] text-muted uppercase">{t.difficulty[difficulty]}</p>
      <h1 className="mt-3 font-display text-5xl leading-[0.95]">{t.emptyDeck.title}</h1>
      <p className="mt-4 text-lg leading-relaxed">
        {t.emptyDeck.text(t.difficulty[difficulty])}
      </p>
      <div className="mt-auto grid gap-3 pt-10">
        <button type="button" className={solidButtonClass} onClick={onChooseDifficulty}>
          {t.emptyDeck.otherLevel}
        </button>
        {onShowLastCard ? (
          <button type="button" className="min-h-14 w-full rounded-2xl border border-line px-4 text-lg font-semibold" onClick={onShowLastCard}>
            {t.emptyDeck.lastCard}
          </button>
        ) : null}
      </div>
    </div>
  )
}
