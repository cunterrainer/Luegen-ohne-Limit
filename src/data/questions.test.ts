import { describe, expect, it } from 'vitest'
import { questionById, questions, questionsIn } from './questions'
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

  it('has the same cards in the same order in English', () => {
    const english = questionsIn('en')
    expect(english.map((question) => question.id)).toEqual(questions.map((question) => question.id))
    for (const question of english) {
      expect(question.text).toMatch(/^How many .+ can you name\?$/)
    }
    expect(questionById('easy-50', 'en')?.text).toBe('How many German federal states can you name?')
    expect(questionById('medium-32', 'en')?.text).toBe('How many Star Wars characters can you name?')
    expect(questionById('hard-25', 'en')?.text).toBe('How many German chancellors can you name?')
    expect(questionById('hard-50', 'en')?.text).toBe('How many TV presenters can you name?')
  })
})
