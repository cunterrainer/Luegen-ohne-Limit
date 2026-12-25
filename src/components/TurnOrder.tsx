import { useLanguage } from '../i18n/LanguageProvider'

type TurnOrderProps = {
  names: readonly string[]
  order: readonly string[] | null
  onChoose: (name: string) => void
  onUndo: (() => void) | null
}

export function TurnOrder({ names, order, onChoose, onUndo }: TurnOrderProps) {
  const { t } = useLanguage()

  if (!order) {
    return (
      <section className="mt-4 rounded-3xl border border-line bg-surface p-4" aria-label={t.turns.whoDrew}>
        <h2 className="text-base font-semibold">{t.turns.whoDrew}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {names.map((name) => (
            <button
              key={name}
              type="button"
              className="min-h-11 max-w-full rounded-full border border-line px-4 py-2 text-base font-semibold break-words"
              onClick={() => onChoose(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="mt-4 rounded-3xl border border-line bg-surface px-4 pt-1 pb-3" aria-label={t.turns.title}>
      <div className="flex min-h-11 items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-muted">{t.turns.title}</h2>
        {onUndo ? (
          <button type="button" className="min-h-11 rounded-full px-2 text-sm font-semibold" onClick={onUndo}>
            {t.turns.undo}
          </button>
        ) : null}
      </div>
      <ol className="flex flex-wrap items-center">
        {order.map((name, index) => {
          const first = index === 0
          return (
            <li key={name} className="flex max-w-full items-center">
              <button
                type="button"
                aria-pressed={first}
                className="flex min-h-11 min-w-11 items-center justify-center text-lg font-semibold"
                onClick={() => {
                  if (!first) onChoose(name)
                }}
              >
                <span className={`min-w-0 break-words ${first ? 'rounded-full bg-fg px-3 py-1 text-bg' : 'px-1'}`}>{name}</span>
              </button>
              {/* The arrow trails its name, so a line break never starts with one. */}
              <span aria-hidden="true" className="shrink-0 px-1 text-muted">
                {index < order.length - 1 ? '→' : '↻'}
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
