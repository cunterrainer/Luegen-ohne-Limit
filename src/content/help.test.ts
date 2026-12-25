import { describe, expect, it } from 'vitest'
import { helpContent } from './help'

const expected = {
  de: { faces: '1 und 2', points: '10 Punkte', time: '60 Sekunden' },
  en: { faces: '1 and 2', points: '10 points', time: '60 seconds' },
}

describe.each(['de', 'en'] as const)('help (%s)', (language) => {
  const { guideDicePointsNotes, guideDiceRows, guideIntro, guideSteps, guideStorage, guideTime, guideTimeChips, pageHelp } =
    helpContent[language]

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
    expect(all).toMatch(/browser/i)
    expect(guideDiceRows.map((row) => row.faces).join(' ')).toContain(expected[language].faces)
    expect(guideDiceRows.map((row) => row.points).join(' ')).toContain(expected[language].points)
    expect(guideTimeChips.map((chip) => chip.detail).join(' ')).toContain(expected[language].time)
    expect(guideTimeChips.map((chip) => chip.label).join(' ')).toContain('15+')
  })
})
