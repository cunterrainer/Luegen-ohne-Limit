/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { palette } from './palette'
import { ThemeProvider, ThemeSelector } from './ThemeProvider'
import { parseThemePreference, readThemePreference, resolveTheme, THEME_STORAGE_KEY, writeThemePreference } from './theme'

const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8')

describe('theme preference', () => {
  it('falls back to system and resolves light or dark', () => {
    expect(parseThemePreference(null)).toBe('system')
    expect(parseThemePreference('nope')).toBe('system')
    expect(parseThemePreference('dark')).toBe('dark')
    expect(resolveTheme('system', true)).toBe('dark')
    expect(resolveTheme('system', false)).toBe('light')
    expect(resolveTheme('light', true)).toBe('light')
    const storage = {
      getItem: () => {
        throw new Error('blocked')
      },
      setItem: () => {},
    }
    expect(readThemePreference(storage)).toBe('system')
  })

  it('persists the explicit choice', () => {
    const values = new Map<string, string>()
    const storage = {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => {
        values.set(key, value)
      },
    }
    writeThemePreference(storage, 'dark')
    expect(readThemePreference(storage)).toBe('dark')
    expect(values.get(THEME_STORAGE_KEY)).toBe('dark')
  })

  it('keeps the approved colors and readable contrast', () => {
    const pairs: Array<[string, string]> = [
      [palette.easyInk, palette.easy],
      [palette.mediumInk, palette.medium],
      [palette.hardInk, palette.hard],
      [palette.lightText, palette.paper],
      [palette.lightMuted, palette.paper],
      [palette.darkText, palette.charcoal],
      [palette.darkMuted, palette.charcoal],
    ]
    for (const [foreground, background] of pairs) {
      expect(contrast(foreground, background)).toBeGreaterThanOrEqual(4.5)
    }
    const normalized = css.toLowerCase()
    for (const color of [palette.paper, palette.charcoal, palette.easy, palette.easyInk, palette.medium, palette.mediumInk, palette.hard, palette.hardInk]) {
      expect(normalized).toContain(color.toLowerCase())
    }
  })

  it('applies a chosen theme and stores it', () => {
    render(
      <ThemeProvider>
        <ThemeSelector />
      </ThemeProvider>,
    )
    fireEvent.click(screen.getByRole('radio', { name: /Dunkel/ }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    fireEvent.click(screen.getByRole('radio', { name: /Automatisch/ }))
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('system')
  })
})

function contrast(foreground: string, background: string): number {
  const l1 = luminance(foreground)
  const l2 = luminance(background)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

function luminance(hex: string): number {
  const value = hex.replace('#', '')
  const channels = [0, 2, 4].map((index) => {
    const channel = Number.parseInt(value.slice(index, index + 2), 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!
}
