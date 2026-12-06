import type { ReactNode } from 'react'

export type ModalProps = {
  title: string
  children: ReactNode
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}
