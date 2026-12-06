import type { Filter } from '../../types/todo'
import styles from './TodoFilters.module.css'

type TodoFiltersProps = {
  filter: Filter
  activeCount: number
  visibleCount: number
  onFilterChange: (filter: Filter) => void
}

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

export function TodoFilters({
  filter,
  activeCount,
  visibleCount,
  onFilterChange,
}: TodoFiltersProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.filters} role="group" aria-label="篩選待辦事項">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className={filter === value ? styles.activeFilter : ''}
            aria-pressed={filter === value}
            onClick={() => onFilterChange(value)}
          >
            {filter === value && <span aria-hidden="true">✓ </span>}
            <span lang="en">{label}</span>
          </button>
        ))}
      </div>
      <span className={styles.count} role="status" aria-atomic="true">
        {filter === 'all' ? '全部' : filter === 'active' ? '未完成' : '已完成'}：
        顯示 {visibleCount} 項，剩餘 {activeCount} 項未完成
      </span>
    </div>
  )
}
