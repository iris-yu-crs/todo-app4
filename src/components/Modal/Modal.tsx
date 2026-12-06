import { useId } from 'react'
import { useModal } from '../../hooks/useModal'
import type { ModalProps } from '../../types/modal'
import styles from './Modal.module.css'

export function Modal({
  title,
  children,
  confirmLabel,
  onConfirm,
  onCancel,
}: ModalProps) {
  const dialogRef = useModal()
  const titleId = useId()
  const descriptionId = useId()

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault()
        onCancel()
      }}
    >
      <h2 id={titleId} className={styles.title}>{title}</h2>
      <div id={descriptionId} className={styles.description}>{children}</div>
      <div className={styles.actions}>
        <button type="button" className={styles.cancel} onClick={onCancel} autoFocus>
          取消
        </button>
        <button type="button" className={styles.confirm} onClick={onConfirm}>
          {confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
