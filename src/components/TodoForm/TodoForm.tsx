import type { FormEvent, RefObject } from 'react'
import styles from './TodoForm.module.css'

type TodoFormProps = {
  text: string
  inputRef: RefObject<HTMLInputElement | null>
  onTextChange: (text: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function TodoForm({
  text,
  inputRef,
  onTextChange,
  onSubmit,
}: TodoFormProps) {
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <label className={styles.srOnly} htmlFor="todo-input">
        新增待辦事項
      </label>
      <input
        id="todo-input"
        ref={inputRef}
        type="text"
        value={text}
        onChange={(event) => onTextChange(event.target.value)}
        placeholder="輸入待辦事項"
      />
      <button type="submit">新增</button>
    </form>
  )
}
