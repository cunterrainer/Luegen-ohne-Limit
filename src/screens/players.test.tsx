import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { App } from '../App'
import { GameProvider } from '../game/GameProvider'

vi.mock('../pwa/UpdatePrompt', () => ({ UpdatePrompt: () => null }))

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))
const renderApp = () =>
  render(
    <GameProvider>
      <App />
    </GameProvider>,
  )

function enter(names: string[]) {
  click('Namen eintragen')
  for (const name of names) {
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: name } })
    click('Hinzufügen')
  }
  click('Zur Startseite')
}

const shownOrder = () =>
  within(screen.getByRole('region', { name: 'Reihenfolge' }))
    .getAllByRole('listitem')
    .map((item) => within(item).getByRole('button').textContent)

describe('bidding order', () => {
  it('stays out of the way without names or with only two', () => {
    renderApp()
    enter(['Anna', 'Tom'])
    click('Neues Spiel')
    click(/^Einfach/)
    expect(screen.queryByText('Wer hat die Karte gezogen?')).toBeNull()
  })

  it('draws an order per card, keeps it after a reload and moves on clockwise', () => {
    const { unmount } = renderApp()
    enter(['Anna', 'Tom', 'Lisa'])
    click('Neues Spiel')
    click(/^Einfach/)
    click('Tom')
    const order = shownOrder()
    expect(order[0]).toBe('Tom')
    expect([...order].sort()).toEqual(['Anna', 'Lisa', 'Tom'])

    unmount()
    renderApp()
    click('Fortsetzen')
    expect(shownOrder()).toEqual(order)

    click('Tom')
    expect(shownOrder()).toEqual(order)
    expect(screen.queryByRole('button', { name: 'Rückgängig' })).toBeNull()

    click('Anna')
    expect(shownOrder()[0]).toBe('Anna')
    click('Rückgängig')
    expect(shownOrder()).toEqual(order)
    expect(screen.queryByRole('button', { name: 'Rückgängig' })).toBeNull()
    click('Anna')

    click('Nächste Karte')
    expect(screen.queryByRole('button', { name: 'Rückgängig' })).toBeNull()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(shownOrder()[0]).toBe('Anna')

    click('Zur Stufenauswahl')
    click(/^Mittel/)
    expect(shownOrder()[0]).toBe('Tom')
  })

  it('moves a name with the arrow keys', () => {
    renderApp()
    enter(['Anna', 'Tom', 'Lisa'])
    click('Namen eintragen')
    fireEvent.keyDown(screen.getByRole('button', { name: 'Lisa verschieben' }), { key: 'ArrowUp' })
    expect(screen.getAllByRole('button', { name: /verschieben$/ }).map((button) => button.getAttribute('aria-label'))).toEqual([
      'Anna verschieben',
      'Lisa verschieben',
      'Tom verschieben',
    ])
  })
})
