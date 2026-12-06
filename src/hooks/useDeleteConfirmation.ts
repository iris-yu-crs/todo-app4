import { useEffect, useRef, useState } from 'react'
import type { Todo } from '../types/todo'

export function useDeleteConfirmation(deleteTodo: (id: number) => void) {
  const [pendingTodo, setPendingTodo] = useState<Todo | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const focusTargetRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!pendingTodo && focusTargetRef.current) {
      focusTargetRef.current.focus()
      focusTargetRef.current = null
    }
  }, [pendingTodo])

  const requestDelete = (todo: Todo, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setPendingTodo(todo)
  }

  const cancelDelete = () => {
    focusTargetRef.current = triggerRef.current
    setPendingTodo(null)
  }

  const confirmDelete = () => {
    if (pendingTodo) {
      deleteTodo(pendingTodo.id)
      focusTargetRef.current = inputRef.current
      setPendingTodo(null)
    }
  }

  return { pendingTodo, requestDelete, cancelDelete, confirmDelete, inputRef }
}
