import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { OptionGroup } from '../components/OptionGroup'
import { LANGUAGES, type Language } from '../domain/types'
import { readLanguage, writeLanguage } from './language'
import { messages, type Messages } from './messages'

type LanguageContextValue = {
  language: Language
  t: Messages
  setLanguage: (language: Language) => void
}

// German is the default, also for components rendered without the provider.
const LanguageContext = createContext<LanguageContextValue>({ language: 'de', t: messages.de, setLanguage: () => {} })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => readLanguage(window.localStorage))
  const t = messages[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.appTitle
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.appDescription)
  }, [language, t])

  const setLanguage = (next: Language) => {
    setLanguageState(next)
    writeLanguage(window.localStorage, next)
  }

  return <LanguageContext.Provider value={{ language, t, setLanguage }}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext)
}

const LANGUAGE_NAMES: Record<Language, string> = { de: 'Deutsch', en: 'English' }

export function LanguageSelector() {
  const { language, t, setLanguage } = useLanguage()
  return (
    <OptionGroup
      title={t.language.title}
      note={t.language.note}
      options={LANGUAGES.map((value) => ({ value, label: LANGUAGE_NAMES[value], lang: value }))}
      selected={language}
      onSelect={setLanguage}
    />
  )
}
