import { describe, it, expect } from 'vitest'

describe('test environment', () => {
  it('provides a DOM', () => {
    expect(typeof document).toBe('object')
    expect(document.createElement('div').tagName).toBe('DIV')
  })
})
