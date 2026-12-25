import { describe, expect, it } from 'vitest'
import { normalizeBase } from './basePath'

describe('base path', () => {
  it('keeps local root and normalizes a project subpath', () => {
    expect(normalizeBase(undefined)).toBe('/')
    expect(normalizeBase('/')).toBe('/')
    expect(normalizeBase('luegen-ohne-limit')).toBe('/luegen-ohne-limit/')
    expect(normalizeBase('/luegen-ohne-limit/')).toBe('/luegen-ohne-limit/')
  })
})
