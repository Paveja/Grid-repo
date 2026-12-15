import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(cleanup)

describe('school homepage', () => {
  it('provides navigation to the school and admissions information', () => {
    render(<App />)

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeTruthy()
    expect(within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole('link', { name: 'Admissions' }).getAttribute('href')).toBe('#admissions')
    expect(screen.getByRole('heading', { name: /Let them grow/ })).toBeTruthy()
    expect(screen.getByRole('link', { name: /Start a conversation/ }).getAttribute('href')).toBe('mailto:hello@willowandpine.school')
  })
})
