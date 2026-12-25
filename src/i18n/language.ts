import type { Language } from '../domain/types'

export const LANGUAGE_STORAGE_KEY = 'luegen-ohne-limit.language'

export function parseLanguage(value: unknown): Language {
  return value === 'en' ? 'en' : 'de'
}

export function readLanguage(storage: Pick<Storage, 'getItem'>): Language {
  try {
    return parseLanguage(storage.getItem(LANGUAGE_STORAGE_KEY))
  } catch {
    return 'de'
  }
}

export function writeLanguage(storage: Pick<Storage, 'setItem'>, language: Language): boolean {
  try {
    storage.setItem(LANGUAGE_STORAGE_KEY, language)
    return true
  } catch {
    return false
  }
}
