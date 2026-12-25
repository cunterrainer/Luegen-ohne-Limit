import { describe, expect, it } from 'vitest'
import { questions } from './questions'
import { DIFFICULTIES } from '../domain/types'

describe('question catalog', () => {
  it('has 150 unique ids and 50 cards in each difficulty', () => {
    expect(questions).toHaveLength(150)
    expect(new Set(questions.map((question) => question.id)).size).toBe(150)
    for (const difficulty of DIFFICULTIES) {
      expect(questions.filter((question) => question.difficulty === difficulty)).toHaveLength(50)
    }
  })

  it('has no repeated question', () => {
    expect(new Set(questions.map((question) => question.text)).size).toBe(150)
  })

  it('phrases every card as "Wie viele … kannst du nennen?"', () => {
    for (const question of questions) {
      expect(question.text).toMatch(/^Wie viele .+ kannst du nennen\?$/)
    }
  })

  it('keeps the approved ends of each deck', () => {
    const text = (id: string) => questions.find((question) => question.id === id)?.text
    expect(text('easy-01')).toBe('Wie viele Länder kannst du nennen?')
    expect(text('easy-50')).toBe('Wie viele deutsche Bundesländer kannst du nennen?')
    expect(text('medium-01')).toBe('Wie viele Länder in Afrika kannst du nennen?')
    expect(text('medium-50')).toBe('Wie viele Hauptstädte weltweit kannst du nennen?')
    expect(text('hard-01')).toBe('Wie viele afrikanische Hauptstädte kannst du nennen?')
    expect(text('hard-50')).toBe('Wie viele Fernsehmoderatorinnen und Fernsehmoderatoren kannst du nennen?')
  })
})
