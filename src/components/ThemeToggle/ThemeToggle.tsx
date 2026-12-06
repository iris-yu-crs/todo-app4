import type { Theme } from '../../types/theme'
import styles from './ThemeToggle.module.css'

type ThemeToggleProps = {
  theme: Theme
  onToggle: () => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const label = theme === 'light' ? '切換為暗色模式' : '切換為亮色模式'

  return (
    <button className={styles.button} type="button" onClick={onToggle}>
      {label}
    </button>
  )
}
