import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import KeyValue from './KeyValue'

describe('KeyValue', () => {
  it('renders nothing for an empty row list', () => {
    const { container } = render(<KeyValue rows={[]} />)
    expect(container.querySelector('dl')).toBeNull()
    expect(container.textContent).toBe('')
  })

  it('renders each label and value', () => {
    render(
      <KeyValue
        rows={[
          { label: 'top_k', value: '5' },
          { label: 'model', value: 'bge-rerank' }
        ]}
      />
    )
    expect(screen.getByText('top_k')).toBeTruthy()
    expect(screen.getByText('5')).toBeTruthy()
    expect(screen.getByText('model')).toBeTruthy()
    expect(screen.getByText('bge-rerank')).toBeTruthy()
  })

  it('renders values in monospace by default, since rows carry data', () => {
    render(<KeyValue rows={[{ label: 'top_k', value: '5' }]} />)
    expect(screen.getByText('5').className).toMatch(/mono/)
  })

  it('renders duplicate labels without colliding React keys', () => {
    const warn = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(
      <KeyValue
        rows={[
          { label: 'score', value: '0.91' },
          { label: 'score', value: '0.88' }
        ]}
      />
    )
    expect(screen.getAllByText('score')).toHaveLength(2)
    expect(warn).not.toHaveBeenCalled()
    warn.mockRestore()
  })

  it('lets a row opt out of monospace', () => {
    render(<KeyValue rows={[{ label: 'note', value: 'prose here', mono: false }]} />)
    expect(screen.getByText('prose here').className).not.toMatch(/mono/)
  })
})
