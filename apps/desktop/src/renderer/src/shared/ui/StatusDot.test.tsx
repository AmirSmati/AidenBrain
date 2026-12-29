import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import StatusDot from './StatusDot'

const glyphs = { pending: '○', running: '◍', ok: '●', warn: '▲', error: '✕' } as const

describe('StatusDot', () => {
  it.each(Object.entries(glyphs))('renders a distinct glyph for %s', (status, glyph) => {
    render(<StatusDot status={status as keyof typeof glyphs} />)
    expect(screen.getByRole('img', { name: status }).textContent).toBe(glyph)
  })

  it('renders every status with a different glyph', () => {
    expect(new Set(Object.values(glyphs)).size).toBe(Object.keys(glyphs).length)
  })

  it('shows the label text when given one', () => {
    render(<StatusDot status="ok" label="backend ready" />)
    expect(screen.getByText('backend ready')).toBeTruthy()
  })
})
