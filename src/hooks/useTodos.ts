import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Filter, Todo } from '../types/todo'

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const nextId = useRef(1)

  const addTodo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedText = text.trim()
    if (!trimmedText) return

    setTodos((currentTodos) => [
      ...currentTodos,
      { id: nextId.current++, text: trimmedText, completed: false },
    ])
    setText('')
  }

  const toggleTodo = (id: number) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const deleteTodo = (id: number) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id),
    )
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeCount = todos.filter((todo) => !todo.completed).length

  return {
    text,
    setText,
    filter,
    setFilter,
    filteredTodos,
    activeCount,
    addTodo,
    toggleTodo,
    deleteTodo,
  }
}
