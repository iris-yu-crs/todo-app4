import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { TodoApp } from '../TodoApp/TodoApp'

afterEach(cleanup)

describe('theme toggle', () => {
  it('starts in light mode and switches the whole app between themes', () => {
    render(<TodoApp />)

    expect(document.documentElement.dataset.theme).toBe('light')
    fireEvent.click(screen.getByRole('button', { name: '切換為暗色模式' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(screen.getByRole('button', { name: '切換為亮色模式' })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: '切換為亮色模式' }))
    expect(document.documentElement.dataset.theme).toBe('light')
  })
})
