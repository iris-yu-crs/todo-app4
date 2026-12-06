import type { Todo } from '../../types/todo'
import styles from './TodoList.module.css'

type TodoListProps = {
  todos: Todo[]
  onToggle: (id: number) => void
  onDelete: (todo: Todo, trigger: HTMLButtonElement) => void
}

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return <p className={styles.emptyState}>沒有待辦事項</p>
  }

  return (
    <ul className={styles.list}>
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={todo.completed ? styles.completed : ''}
        >
          <label>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo.id)}
            />
            <span>{todo.text}</span>
          </label>
          <button
            type="button"
            className={styles.deleteButton}
            aria-label={`刪除 ${todo.text}`}
            onClick={(event) => onDelete(todo, event.currentTarget)}
          >
            刪除
          </button>
        </li>
      ))}
    </ul>
  )
}
