import { StrictMode } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { TodoApp } from '../TodoApp/TodoApp'
import { Modal } from './Modal'

beforeAll(() => {
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
    configurable: true,
    value(this: HTMLDialogElement) {
      this.setAttribute('open', '')
    },
  })
  Object.defineProperty(HTMLDialogElement.prototype, 'close', {
    configurable: true,
    value(this: HTMLDialogElement) {
      this.removeAttribute('open')
    },
  })
})

afterEach(cleanup)

afterAll(() => {
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
})

describe('Modal', () => {
  it('renders its title and description and calls confirm', () => {
    const onConfirm = vi.fn()
    render(
      <Modal title="確認操作" confirmLabel="確認" onConfirm={onConfirm} onCancel={vi.fn()}>
        請確認此操作
      </Modal>,
    )

    const dialog = screen.getByRole('dialog', { name: '確認操作' })
    expect(dialog.getAttribute('aria-describedby')).toBeTruthy()
    expect(within(dialog).getByText('請確認此操作')).toBeTruthy()
    fireEvent.click(within(dialog).getByRole('button', { name: '確認' }))
    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it('calls cancel when the cancel button or Escape is used', () => {
    const onCancel = vi.fn()
    render(
      <Modal title="確認操作" confirmLabel="確認" onConfirm={vi.fn()} onCancel={onCancel}>
        請確認此操作
      </Modal>,
    )

    const dialog = screen.getByRole('dialog', { name: '確認操作' })
    fireEvent.click(within(dialog).getByRole('button', { name: '取消' }))
    fireEvent(dialog, new Event('cancel', { bubbles: false, cancelable: true }))
    expect(onCancel).toHaveBeenCalledTimes(2)
  })
})

describe('Todo deletion confirmation', () => {
  it('preserves the todo on cancel and deletes only the selected todo on confirmation', () => {
    render(<StrictMode><TodoApp /></StrictMode>)
    const input = screen.getByLabelText('新增待辦事項')

    fireEvent.change(input, { target: { value: '第一件事' } })
    fireEvent.click(screen.getByRole('button', { name: '新增' }))
    fireEvent.change(input, { target: { value: '第二件事' } })
    fireEvent.click(screen.getByRole('button', { name: '新增' }))
    const deleteButton = screen.getByRole('button', { name: '刪除 第一件事' })
    deleteButton.focus()
    fireEvent.click(deleteButton)

    let dialog = screen.getByRole('dialog', { name: '確認刪除' })
    expect(within(dialog).getByText('確定要刪除「第一件事」嗎？')).toBeTruthy()
    expect(screen.getByText('第一件事')).toBeTruthy()
    fireEvent.click(within(dialog).getByRole('button', { name: '取消' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByText('第一件事')).toBeTruthy()
    expect(document.activeElement).toBe(deleteButton)

    fireEvent.click(screen.getByRole('button', { name: '刪除 第一件事' }))
    dialog = screen.getByRole('dialog', { name: '確認刪除' })
    fireEvent(dialog, new Event('cancel', { bubbles: false, cancelable: true }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByText('第一件事')).toBeTruthy()
    expect(document.activeElement).toBe(deleteButton)

    fireEvent.click(screen.getByRole('button', { name: '刪除 第一件事' }))
    dialog = screen.getByRole('dialog', { name: '確認刪除' })
    fireEvent.click(within(dialog).getByRole('button', { name: '刪除' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.queryByText('第一件事')).toBeNull()
    expect(screen.getByText('第二件事')).toBeTruthy()
    expect(document.activeElement).toBe(input)
    expect(screen.getByRole('status').textContent).toContain('剩餘 1 項未完成')
  })

  it('keeps filters and completion working when deleting a completed todo', () => {
    render(<TodoApp />)
    fireEvent.change(screen.getByLabelText('新增待辦事項'), {
      target: { value: '完成事項' },
    })
    fireEvent.click(screen.getByRole('button', { name: '新增' }))
    fireEvent.click(screen.getByRole('checkbox', { name: '完成事項' }))
    fireEvent.click(screen.getByRole('button', { name: 'Active' }))
    expect(screen.queryByText('完成事項')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Completed' }))
    expect(screen.getByText('完成事項')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '刪除 完成事項' }))
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: '刪除' }))
    expect(screen.queryByText('完成事項')).toBeNull()
    expect(screen.getByText('沒有待辦事項')).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByLabelText('新增待辦事項'))
    expect(screen.getByRole('status').textContent).toContain('剩餘 0 項未完成')
  })

  it('exposes the selected filter and announces the filtered result count', () => {
    render(<TodoApp />)
    const group = screen.getByRole('group', { name: '篩選待辦事項' })
    const allButton = within(group).getByRole('button', { name: 'All' })
    const activeButton = within(group).getByRole('button', { name: 'Active' })
    expect(allButton.getAttribute('aria-pressed')).toBe('true')
    expect(allButton.textContent).toContain('✓')
    expect(within(allButton).getByText('All').getAttribute('lang')).toBe('en')

    fireEvent.change(screen.getByLabelText('新增待辦事項'), {
      target: { value: '一件事' },
    })
    fireEvent.click(screen.getByRole('button', { name: '新增' }))
    fireEvent.click(activeButton)
    expect(activeButton.getAttribute('aria-pressed')).toBe('true')
    expect(activeButton.textContent).toContain('✓')
    expect(allButton.getAttribute('aria-pressed')).toBe('false')
    expect(screen.getByRole('status').textContent).toMatch(/未完成：\s*顯示 1 項/)
    fireEvent.click(screen.getByRole('checkbox', { name: '一件事' }))
    expect(screen.getByRole('status').textContent).toContain('顯示 0 項，剩餘 0 項未完成')
  })
})
