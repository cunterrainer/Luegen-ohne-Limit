import { describe, expect, it } from 'vitest'
import { fullGuide, pageHelp } from './help'

describe('help', () => {
  it('has a short note for every screen and a full guide', () => {
    for (const block of Object.values(pageHelp)) {
      expect(block.title.length).toBeGreaterThan(0)
      expect(block.paragraphs.length).toBeGreaterThan(0)
    }
    const guide = fullGuide.flatMap((section) => section.paragraphs).join(' ')
    expect(guide).toContain('300')
    expect(guide).toContain('1 Punkt')
    expect(guide).toContain('1 und 2')
    expect(guide).toContain('eine Minute')
    expect(guide).toContain('Browser')
  })
})
