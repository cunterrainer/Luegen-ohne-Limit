import { guideDicePointsNotes, guideDiceRows, guideIntro, guideSteps, guideStorage, guideTime, guideTimeChips } from '../content/help'
import { DIFFICULTY_LABEL } from '../domain/types'
import { difficultyCardClass } from '../theme/difficulty'

export function InstructionsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 flex-col">
      <button type="button" className="min-h-11 self-start rounded-full px-1 text-base font-semibold" onClick={onBack}>
        Zurück
      </button>
      <p className="mt-4 text-sm font-semibold tracking-[0.16em] text-muted uppercase">Spielregeln</p>
      <h1 className="mt-2 font-display text-5xl leading-[0.95]">Anleitung</h1>

      <section className="mt-6 grid gap-3 rounded-3xl border border-line bg-surface p-5">
        <h2 className="font-display text-3xl leading-none">Worum es geht</h2>
        {guideIntro.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="mt-8 grid gap-3">
        <h2 className="font-display text-3xl leading-none">Eine Runde</h2>
        <ol className="grid gap-3">
          {guideSteps.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-3xl border border-line bg-surface p-4">
              <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-fg font-display text-2xl leading-none text-bg">
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-xl leading-tight">{step.title}</h3>
                <p className="mt-1 text-base leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-8 grid gap-3">
        <h2 className="font-display text-3xl leading-none">Würfel und Punkte</h2>
        <div className="grid gap-3">
          {guideDiceRows.map((row) => (
            <div key={row.difficulty} className={`flex items-center justify-between gap-3 rounded-3xl px-5 py-4 ${difficultyCardClass[row.difficulty]}`}>
              <span className="font-display text-3xl leading-none">{DIFFICULTY_LABEL[row.difficulty]}</span>
              <span className="text-right text-sm font-semibold leading-snug">
                {row.faces}
                <br />
                {row.points}
              </span>
            </div>
          ))}
        </div>
        {guideDicePointsNotes.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="mt-8 grid gap-3">
        <h2 className="font-display text-3xl leading-none">Zeit</h2>
        <div className="grid grid-cols-2 gap-3">
          {guideTimeChips.map((chip) => (
            <div key={chip.label} className="rounded-3xl bg-fg px-4 py-3 text-bg">
              <span className="block font-display text-3xl leading-none">{chip.label}</span>
              <span className="mt-2 block text-sm font-semibold">{chip.detail}</span>
            </div>
          ))}
        </div>
        {guideTime.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="mt-8 grid gap-3 rounded-3xl border border-line bg-surface p-5">
        <h2 className="font-display text-2xl leading-tight">Speicher</h2>
        {guideStorage.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>
    </div>
  )
}
