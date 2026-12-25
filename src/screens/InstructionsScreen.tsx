import { fullGuide, GUIDE_SOURCE } from '../content/help'

export function InstructionsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-1 flex-col">
      <button type="button" className="min-h-11 self-start rounded-full px-1 text-base font-semibold" onClick={onBack}>
        Zurück
      </button>
      <h1 className="mt-4 font-display text-5xl leading-[0.95]">Anleitung</h1>
      <div className="mt-6 grid gap-6">
        {fullGuide.map((section) => (
          <section key={section.heading} className="grid gap-2">
            <h2 className="font-display text-2xl leading-tight">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
      <p className="mt-8 text-sm leading-relaxed text-muted">
        Ablauf und Punkte nach der{' '}
        <a className="underline" href={GUIDE_SOURCE} target="_blank" rel="noreferrer">
          Verlagseite
        </a>
        . Der Text hier ist umformuliert. Einfach zählt 1, Mittel 2, Schwer 3. Ziel sind 300 Punkte.
      </p>
    </div>
  )
}
