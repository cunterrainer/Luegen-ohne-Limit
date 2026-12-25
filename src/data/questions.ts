import catalogSource from './catalog.de.txt?raw'
import { DIFFICULTIES, type Difficulty, type Question } from '../domain/types'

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

export const questions: readonly Question[] = parseCatalog(catalogSource)

const byId = new Map(questions.map((question) => [question.id, question]))

export function questionById(id: string | null | undefined): Question | undefined {
  if (!id) return undefined
  return byId.get(id)
}

export function questionsFor(difficulty: Difficulty): Question[] {
  return questions.filter((question) => question.difficulty === difficulty)
}

export function assertCatalogShape(list: readonly Question[]): void {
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
    if (!question.text.startsWith('Wie viele ') || !question.text.endsWith(' kannst du nennen?')) {
      throw new Error(`Unexpected wording: ${question.text}`)
    }
  }
}

assertCatalogShape(questions)
