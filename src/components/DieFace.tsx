import { useLanguage } from '../i18n/LanguageProvider'

const PIPS: Record<number, readonly number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
}

export function DieFace({ face }: { face: number | null }) {
  const { t } = useLanguage()
  const pips = face == null ? [] : (PIPS[face] ?? [])
  return (
    <div
      className="grid h-28 w-28 shrink-0 grid-cols-3 grid-rows-3 rounded-[1.6rem] border border-line bg-surface p-3 shadow-[0_14px_28px_rgba(32,33,36,0.14)]"
      role="img"
      aria-label={face == null ? t.die : t.dieShows(face)}
    >
      {Array.from({ length: 9 }, (_, index) => (
        <span key={index} className="flex items-center justify-center">
          {pips.includes(index) ? <span className="h-4 w-4 rounded-full bg-fg" /> : null}
        </span>
      ))}
    </div>
  )
}
