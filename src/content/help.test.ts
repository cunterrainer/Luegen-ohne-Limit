import { describe, expect, it } from 'vitest'
import { guideDicePointsNotes, guideDiceRows, guideIntro, guideSteps, guideStorage, guideTime, guideTimeChips, pageHelp } from './help'

describe('help', () => {
  it('has a short note for every screen', () => {
    for (const block of Object.values(pageHelp)) {
      expect(block.title.length).toBeGreaterThan(0)
      expect(block.paragraphs.length).toBeGreaterThan(0)
    }
  })

  it('covers the round, the dice, the points, the time and the storage', () => {
    expect(guideSteps).toHaveLength(5)
    expect(guideDiceRows).toHaveLength(3)
    expect(guideTimeChips).toHaveLength(2)
    const all = [
      ...guideIntro,
      ...guideSteps.flatMap((step) => [step.title, step.text]),
      ...guideDicePointsNotes,
      ...guideTime,
      ...guideStorage,
    ].join(' ')
    expect(all).toContain('300')
    expect(all).toContain('Browser')
    expect(guideDiceRows.map((row) => row.faces).join(' ')).toContain('1 und 2')
    expect(guideDiceRows.map((row) => row.points).join(' ')).toContain('10 Punkte')
    expect(guideTimeChips.map((chip) => chip.detail).join(' ')).toContain('60 Sekunden')
    expect(guideTimeChips.map((chip) => chip.label).join(' ')).toContain('15+')
  })
})
