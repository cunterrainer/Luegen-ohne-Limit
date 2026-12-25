type Option<Value extends string> = {
  value: Value
  label: string
  hint?: string
  lang?: string
}

type OptionGroupProps<Value extends string> = {
  title: string
  note: string
  options: ReadonlyArray<Option<Value>>
  selected: Value
  onSelect: (value: Value) => void
}

export function OptionGroup<Value extends string>({ title, note, options, selected, onSelect }: OptionGroupProps<Value>) {
  return (
    <fieldset className="grid gap-3">
      <legend className="font-display text-3xl leading-none">{title}</legend>
      <p className="text-sm leading-relaxed text-muted">{note}</p>
      <div role="radiogroup" aria-label={title} className="grid gap-3">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected === option.value}
            lang={option.lang}
            onClick={() => onSelect(option.value)}
            className={`min-h-14 rounded-2xl border px-4 py-3 text-left ${selected === option.value ? 'border-fg bg-surface' : 'border-line bg-transparent'}`}
          >
            <span className="block text-lg font-semibold">{option.label}</span>
            {option.hint ? <span className="block text-sm text-muted">{option.hint}</span> : null}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
