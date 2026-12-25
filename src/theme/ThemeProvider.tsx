import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { ResolvedTheme, ThemePreference } from '../domain/types'
import { palette } from './palette'
import { readThemePreference, resolveTheme, writeThemePreference } from './theme'

type ThemeContextValue = {
  preference: ThemePreference
  resolved: ResolvedTheme
  setPreference: (preference: ThemePreference) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>(() => {
    if (typeof window === 'undefined') return 'system'
    return readThemePreference(window.localStorage)
  })
  const [systemDark, setSystemDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => setSystemDark(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const resolved = resolveTheme(preference, systemDark)

  useEffect(() => {
    document.documentElement.dataset.theme = resolved
    document.documentElement.style.colorScheme = resolved
    const color = resolved === 'dark' ? palette.charcoal : palette.paper
    document.querySelectorAll('meta[name="theme-color"]').forEach((node) => {
      node.setAttribute('content', color)
    })
  }, [resolved])

  const setPreference = (next: ThemePreference) => {
    setPreferenceState(next)
    writeThemePreference(window.localStorage, next)
  }

  return <ThemeContext.Provider value={{ preference, resolved, setPreference }}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme must be used within ThemeProvider')
  return value
}

const THEME_OPTIONS: Array<{ value: ThemePreference; label: string; hint: string }> = [
  { value: 'system', label: 'Automatisch', hint: 'Wie die Einstellung am iPhone' },
  { value: 'light', label: 'Hell', hint: 'Helles Papier' },
  { value: 'dark', label: 'Dunkel', hint: 'Dunkles Grau' },
]

export function ThemeSelector() {
  const { preference, resolved, setPreference } = useTheme()
  const resolvedLabel = resolved === 'dark' ? 'Dunkel' : 'Hell'

  return (
    <fieldset className="grid gap-3">
      <legend className="font-display text-3xl leading-none">Darstellung</legend>
      <p className="text-sm leading-relaxed text-muted">
        {preference === 'system' ? `Gerade ist es ${resolvedLabel}.` : 'Deine Wahl bleibt auf diesem Gerät gespeichert.'}
      </p>
      <div role="radiogroup" aria-label="Darstellung" className="grid gap-3">
        {THEME_OPTIONS.map((option) => {
          const selected = preference === option.value
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setPreference(option.value)}
              className={`min-h-14 rounded-2xl border px-4 py-3 text-left ${selected ? 'border-fg bg-surface' : 'border-line bg-transparent'}`}
            >
              <span className="block text-lg font-semibold">{option.label}</span>
              <span className="block text-sm text-muted">{option.hint}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
