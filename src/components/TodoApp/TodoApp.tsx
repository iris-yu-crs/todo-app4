import { useDeleteConfirmation } from '../../hooks/useDeleteConfirmation'
import { useTheme } from '../../hooks/useTheme'
import { useTodos } from '../../hooks/useTodos'
import { Modal } from '../Modal/Modal'
import { TodoFilters } from '../TodoFilters/TodoFilters'
import { TodoForm } from '../TodoForm/TodoForm'
import { TodoList } from '../TodoList/TodoList'
import { ThemeToggle } from '../ThemeToggle/ThemeToggle'
import styles from './TodoApp.module.css'

export function TodoApp() {
  const { theme, toggleTheme } = useTheme()
  const {
    text,
    setText,
    filter,
    setFilter,
    filteredTodos,
    activeCount,
    addTodo,
    toggleTodo,
    deleteTodo,
  } = useTodos()
  const { pendingTodo, requestDelete, cancelDelete, confirmDelete, inputRef } =
    useDeleteConfirmation(deleteTodo)

  return (
    <main className={styles.app}>
      <section className={styles.card} aria-labelledby="todo-title">
        <header className={styles.header}>
          <h1 id="todo-title" lang="en">Todo App</h1>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </header>
        <TodoForm
          text={text}
          inputRef={inputRef}
          onTextChange={setText}
          onSubmit={addTodo}
        />
        <TodoFilters
          filter={filter}
          activeCount={activeCount}
          visibleCount={filteredTodos.length}
          onFilterChange={setFilter}
        />
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={requestDelete}
        />
        {pendingTodo && (
          <Modal
            title="確認刪除"
            confirmLabel="刪除"
            onConfirm={confirmDelete}
            onCancel={cancelDelete}
          >
            確定要刪除「{pendingTodo.text}」嗎？
          </Modal>
        )}
      </section>
    </main>
  )
}
