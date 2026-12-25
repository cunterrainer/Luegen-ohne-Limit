import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from '../App'
import { questionById } from '../data/questions'
import { createGame, drawQuestion } from '../domain/deck'
import { saveGame } from '../domain/storage'
import { GameProvider } from '../game/GameProvider'
import { ThemeProvider } from '../theme/ThemeProvider'
import { LANGUAGE_STORAGE_KEY, parseLanguage, readLanguage } from './language'
import { LanguageProvider } from './LanguageProvider'

vi.mock('../pwa/UpdatePrompt', () => ({ UpdatePrompt: () => null }))

function renderApp() {
  return render(
    <LanguageProvider>
      <ThemeProvider>
        <GameProvider>
          <App />
        </GameProvider>
      </ThemeProvider>
    </LanguageProvider>,
  )
}

describe('language', () => {
  beforeEach(() => window.localStorage.clear())

  it('falls back to German', () => {
    expect(parseLanguage(null)).toBe('de')
    expect(parseLanguage('fr')).toBe('de')
    expect(parseLanguage('en')).toBe('en')
    const blocked = {
      getItem: () => {
        throw new Error('blocked')
      },
    }
    expect(readLanguage(blocked)).toBe('de')
  })

  it('switches the interface and the current card, and remembers the choice', () => {
    const { state } = drawQuestion(createGame(), 'easy')
    const id = state.currentQuestionId
    saveGame(window.localStorage, state)

    const { unmount } = renderApp()
    expect(document.documentElement.lang).toBe('de')
    fireEvent.click(screen.getByRole('button', { name: 'Einstellungen' }))
    fireEvent.click(screen.getByRole('radio', { name: 'English' }))
    expect(document.documentElement.lang).toBe('en')
    expect(document.title).toBe('Lies Without Limits')
    expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en')

    fireEvent.click(screen.getByRole('button', { name: 'Home' }))
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(screen.getByRole('heading', { name: questionById(id, 'en')!.text })).toBeTruthy()

    unmount()
    renderApp()
    fireEvent.click(screen.getByRole('button', { name: 'Settings' }))
    fireEvent.click(screen.getByRole('radio', { name: 'Deutsch' }))
    fireEvent.click(screen.getByRole('button', { name: 'Zur Startseite' }))
    fireEvent.click(screen.getByRole('button', { name: 'Fortsetzen' }))
    expect(screen.getByRole('heading', { name: questionById(id)!.text })).toBeTruthy()
  })
})
