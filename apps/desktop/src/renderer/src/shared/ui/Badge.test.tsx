import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Badge from './Badge'

describe('Badge', () => {
  it('defaults to the neutral tone when none is given', () => {
    const { rerender } = render(<Badge>mock</Badge>)
    const withoutTone = screen.getByText('mock').className
    rerender(<Badge tone="neutral">mock</Badge>)
    expect(screen.getByText('mock').className).toBe(withoutTone)
  })

  it('uses a different class for a non-default tone', () => {
    const { rerender } = render(<Badge>mock</Badge>)
    const neutral = screen.getByText('mock').className
    rerender(<Badge tone="error">mock</Badge>)
    expect(screen.getByText('mock').className).not.toBe(neutral)
  })

  it('renders its children', () => {
    render(<Badge tone="accent">SIMULATED</Badge>)
    expect(screen.getByText('SIMULATED')).toBeTruthy()
  })
})
