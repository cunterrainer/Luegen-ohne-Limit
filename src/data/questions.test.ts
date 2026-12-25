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

  it('keeps the approved ends of each deck', () => {
    const text = (id: string) => questions.find((question) => question.id === id)?.text
    expect(text('easy-01')).toBe('Wie viele Fast-Food-Ketten kannst du nennen?')
    expect(text('easy-50')).toBe('Wie viele Dinge, die man am Strand findet, kannst du nennen?')
    expect(text('medium-01')).toBe('Wie viele BMW-Modelle kannst du nennen?')
    expect(text('medium-16')).toBe('Wie viele Charaktere aus „Die Simpsons“ kannst du nennen?')
    expect(text('medium-33')).toBe('Wie viele Charaktere aus „Game of Thrones“ kannst du nennen?')
    expect(text('medium-50')).toBe('Wie viele bekannte Marken für Uhren kannst du nennen?')
    expect(text('hard-01')).toBe('Wie viele Porsche-Modelle kannst du nennen?')
    expect(text('hard-05')).toBe('Wie viele Charaktere aus „Game of Thrones“ kannst du nennen?')
    expect(text('hard-10')).toBe('Wie viele Spiele der „Grand Theft Auto“-Reihe kannst du nennen?')
    expect(text('hard-14')).toBe('Wie viele Charaktere aus dem Marvel-Universum kannst du nennen, die keine Avengers sind?')
    expect(text('hard-37')).toBe('Wie viele bekannte Rennstrecken der Formel 1 kannst du nennen?')
    expect(text('hard-50')).toBe('Wie viele bekannte Songs aus den 1980er-Jahren kannst du nennen?')
  })

  it('does not rewrite the repeated Game of Thrones card', () => {
    const medium = questions.find((question) => question.id === 'medium-33')
    const hard = questions.find((question) => question.id === 'hard-05')
    expect(medium?.text).toBe(hard?.text)
    expect(medium?.id).not.toBe(hard?.id)
  })
})
