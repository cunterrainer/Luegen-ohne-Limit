import { Reorder, useDragControls } from 'motion/react'
import { useState, type FormEvent } from 'react'
import { solidButtonClass } from '../components/buttons'
import { MAX_NAME_LENGTH, MIN_PLAYERS_FOR_ORDER, type AddNameResult } from '../domain/players'
import { useLanguage } from '../i18n/LanguageProvider'

type PlayersScreenProps = {
  names: readonly string[]
  onAdd: (name: string) => AddNameResult['status']
  onRemove: (name: string) => void
  onReorder: (names: string[]) => void
  onBack: () => void
}

export function PlayersScreen({ names, onAdd, onRemove, onReorder, onBack }: PlayersScreenProps) {
  const { t } = useLanguage()
  const [draft, setDraft] = useState('')
  const [problem, setProblem] = useState<'duplicate' | 'full' | null>(null)

  function submit(event: FormEvent) {
    event.preventDefault()
    const status = onAdd(draft)
    if (status === 'added') setDraft('')
    setProblem(status === 'duplicate' || status === 'full' ? status : null)
  }

  function move(name: string, step: -1 | 1) {
    const from = names.indexOf(name)
    const to = from + step
    if (from < 0 || to < 0 || to >= names.length) return
    const next = names.filter((other) => other !== name)
    next.splice(to, 0, name)
    onReorder(next)
  }

  return (
    <div className="flex flex-1 flex-col">
      <button type="button" className="min-h-11 self-start rounded-full px-1 text-base font-semibold" onClick={onBack}>
        {t.toHome}
      </button>
      <h1 className="mt-5 font-display text-4xl leading-none">{t.players.title}</h1>
      <p className="mt-3 text-base leading-relaxed text-muted">{t.players.intro}</p>

      <form className="mt-5 grid gap-3" onSubmit={submit}>
        <input
          type="text"
          value={draft}
          maxLength={MAX_NAME_LENGTH}
          aria-label={t.players.name}
          placeholder={t.players.name}
          autoComplete="off"
          enterKeyHint="done"
          className="min-h-14 w-full rounded-2xl border border-line bg-surface px-4 text-lg placeholder:text-muted"
          onChange={(event) => {
            setDraft(event.target.value)
            setProblem(null)
          }}
        />
        {problem ? (
          <p role="alert" className="text-sm font-semibold">
            {t.players[problem]}
          </p>
        ) : null}
        <button type="submit" className={solidButtonClass} disabled={draft.trim() === ''}>
          {t.players.add}
        </button>
      </form>

      {names.length > 1 ? <p className="mt-6 text-sm leading-relaxed text-muted">{t.players.moveHint}</p> : null}
      {names.length > 0 ? (
        <Reorder.Group as="ol" axis="y" values={[...names]} onReorder={onReorder} className="mt-3 grid grid-cols-1 gap-2">
          {names.map((name) => (
            <PlayerRow key={name} name={name} onMove={(step) => move(name, step)} onRemove={() => onRemove(name)} />
          ))}
        </Reorder.Group>
      ) : null}
      {names.length > 0 && names.length < MIN_PLAYERS_FOR_ORDER ? (
        <p className="mt-3 text-sm leading-relaxed text-muted">{t.players.tooFew}</p>
      ) : null}
    </div>
  )
}

function PlayerRow({ name, onMove, onRemove }: { name: string; onMove: (step: -1 | 1) => void; onRemove: () => void }) {
  const { t } = useLanguage()
  const controls = useDragControls()

  return (
    <Reorder.Item
      as="li"
      value={name}
      dragListener={false}
      dragControls={controls}
      className="flex items-center gap-1 rounded-2xl border border-line bg-surface p-1"
    >
      <button
        type="button"
        aria-label={t.players.move(name)}
        className="flex h-11 w-11 shrink-0 cursor-grab items-center justify-center rounded-full text-muted"
        // Inline, because the unlayered button rule in index.css beats the touch-none utility.
        style={{ touchAction: 'none' }}
        onPointerDown={(event) => controls.start(event)}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return
          event.preventDefault()
          onMove(event.key === 'ArrowUp' ? -1 : 1)
        }}
      >
        <svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M1 1h16M1 6h16M1 11h16" />
        </svg>
      </button>
      <span className="min-w-0 flex-1 text-lg font-semibold break-words select-none">{name}</span>
      <button
        type="button"
        aria-label={t.players.remove(name)}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl leading-none text-muted"
        onClick={onRemove}
      >
        ×
      </button>
    </Reorder.Item>
  )
}
