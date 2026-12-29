import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal('api', {
      health: vi.fn().mockResolvedValue({ status: 'ok', version: '0.1.0' })
    })
  })

  it('renders the backend status label without any template stylesheet', () => {
    render(<App />)
    expect(screen.getByText(/Backend:/)).toBeTruthy()
  })

  it('reports the resolved status once health resolves', async () => {
    render(<App />)
    expect(await screen.findByText(/ok/)).toBeTruthy()
  })
})
