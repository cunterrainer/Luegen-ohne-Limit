import germanSource from './catalog.de.txt?raw'
import englishSource from './catalog.en.txt?raw'
import { DIFFICULTIES, type Difficulty, type Language, type Question } from '../domain/types'

const HEADER: Record<string, Difficulty> = {
  '[easy]': 'easy',
  '[medium]': 'medium',
  '[hard]': 'hard',
}

export function parseCatalog(source: string): Question[] {
  const questions: Question[] = []
  let difficulty: Difficulty | null = null
  let indexInDifficulty = 0

  for (const line of source.split(/\r?\n/)) {
    const text = line.trim()
    if (!text) continue
    const nextDifficulty = HEADER[text]
    if (nextDifficulty) {
      difficulty = nextDifficulty
      indexInDifficulty = 0
      continue
    }
    if (!difficulty) {
      throw new Error('Question appears before a difficulty header.')
    }
    indexInDifficulty += 1
    questions.push({
      id: `${difficulty}-${String(indexInDifficulty).padStart(2, '0')}`,
      difficulty,
      text,
    })
  }

  return questions
}

// Ids are positional, so line N of a deck must be the same card in every language.
const catalogs: Record<Language, readonly Question[]> = {
  de: parseCatalog(germanSource),
  en: parseCatalog(englishSource),
}

const WORDING: Record<Language, { start: string; end: string }> = {
  de: { start: 'Wie viele ', end: ' kannst du nennen?' },
  en: { start: 'How many ', end: ' can you name?' },
}

export const questions = catalogs.de

export function questionsIn(language: Language): readonly Question[] {
  return catalogs[language]
}

const byId: Record<Language, Map<string, Question>> = {
  de: new Map(catalogs.de.map((question) => [question.id, question])),
  en: new Map(catalogs.en.map((question) => [question.id, question])),
}

export function questionById(id: string | null | undefined, language: Language = 'de'): Question | undefined {
  if (!id) return undefined
  return byId[language].get(id)
}

export function questionsFor(difficulty: Difficulty): Question[] {
  return questions.filter((question) => question.difficulty === difficulty)
}

export function assertCatalogShape(list: readonly Question[], language: Language): void {
  const { start, end } = WORDING[language]
  if (list.length !== 150) {
    throw new Error(`Expected 150 questions, found ${list.length}.`)
  }
  const ids = new Set<string>()
  const texts = new Set<string>()
  for (const difficulty of DIFFICULTIES) {
    const group = list.filter((question) => question.difficulty === difficulty)
    if (group.length !== 50) {
      throw new Error(`Expected 50 ${difficulty} questions, found ${group.length}.`)
    }
  }
  for (const question of list) {
    if (ids.has(question.id)) throw new Error(`Duplicate id ${question.id}`)
    ids.add(question.id)
    if (texts.has(question.text)) throw new Error(`Duplicate question: ${question.text}`)
    texts.add(question.text)
    if (!question.text.startsWith(start) || !question.text.endsWith(end)) {
      throw new Error(`Unexpected wording: ${question.text}`)
    }
  }
}

assertCatalogShape(catalogs.de, 'de')
assertCatalogShape(catalogs.en, 'en')
