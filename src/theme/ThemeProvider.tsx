import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { OptionGroup } from '../components/OptionGroup'
import type { ResolvedTheme, ThemePreference } from '../domain/types'
import { useLanguage } from '../i18n/LanguageProvider'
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

const THEME_VALUES: readonly ThemePreference[] = ['system', 'light', 'dark']

export function ThemeSelector() {
  const { t } = useLanguage()
  const { preference, resolved, setPreference } = useTheme()

  return (
    <OptionGroup
      title={t.theme.title}
      note={preference === 'system' ? t.theme.current(t.theme.options[resolved].label) : t.theme.stored}
      options={THEME_VALUES.map((value) => ({ value, ...t.theme.options[value] }))}
      selected={preference}
      onSelect={setPreference}
    />
  )
}
