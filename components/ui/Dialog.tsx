"use client"

import { useEffect, useRef, type ReactNode } from "react"

export function Dialog({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) element.showModal()
    else if (!open && element.open) element.close()
  }, [open])
  return <dialog ref={dialog} className="nv-dialog" aria-label={title} onCancel={onClose} onClose={onClose} onClick={event => {
    if (event.target !== event.currentTarget) return
    const box = event.currentTarget.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) onClose()
  }}>
    <button className="nv-dialog-close" type="button" onClick={onClose} aria-label="Close">×</button>
    <h2>{title}</h2>
    {children}
  </dialog>
}
