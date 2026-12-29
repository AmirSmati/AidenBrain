import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Panel from './Panel'

describe('Panel', () => {
  it('renders no heading when given no title', () => {
    render(<Panel>body</Panel>)
    expect(screen.queryByRole('heading')).toBeNull()
  })

  it('renders the title as a heading when given one', () => {
    render(<Panel title="Retrieval">body</Panel>)
    expect(screen.getByRole('heading', { name: 'Retrieval' })).toBeTruthy()
  })

  it('renders its children in both cases', () => {
    const { rerender } = render(<Panel>body</Panel>)
    expect(screen.getByText('body')).toBeTruthy()
    rerender(<Panel title="Retrieval">body</Panel>)
    expect(screen.getByText('body')).toBeTruthy()
  })

  it('renders no header when actions is a falsy conditional result', () => {
    const { rerender } = render(<Panel actions={null}>body</Panel>)
    expect(document.querySelector('header')).toBeNull()
    rerender(<Panel actions={false}>body</Panel>)
    expect(document.querySelector('header')).toBeNull()
  })

  it('renders no heading for an empty title string', () => {
    render(<Panel title="">body</Panel>)
    expect(screen.queryByRole('heading')).toBeNull()
  })

  it('renders a header for actions even with no title', () => {
    render(<Panel actions={<button>run</button>}>body</Panel>)
    expect(screen.getByRole('button', { name: 'run' })).toBeTruthy()
  })
})
