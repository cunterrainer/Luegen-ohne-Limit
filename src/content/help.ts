import type { Language } from '../domain/types'
import type { ScreenName } from '../game/navigation'
import * as de from './help.de'
import * as en from './help.en'

export type HelpId = ScreenName | 'recovery'

export type HelpBlock = {
  title: string
  paragraphs: string[]
}

export const helpContent: Record<Language, typeof de> = { de, en }
