import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { KeyHints } from './KeyHints'

test('shows the shortcuts, and N opens the folder picker', () => {
  const onPicker = vi.fn()
  render(<KeyHints hasChoices onPicker={onPicker} />)
  expect(screen.getByText('Pick a choice')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: /choose any folder/i }))
  expect(onPicker).toHaveBeenCalledOnce()
})

test('hides 1 2 3 when the card has no choices', () => {
  render(<KeyHints hasChoices={false} onPicker={() => {}} />)
  expect(screen.queryByText('Pick a choice')).toBeNull()
})
