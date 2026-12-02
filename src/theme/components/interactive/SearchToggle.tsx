'use client'

import { clsx } from 'clsx'
import { Search, X } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { header as styles } from '../styles/header'

/** The header's search behind an icon: a bar that opens under the header, next in the tab order after the button. */
export const SearchToggle = ({ label, close, children }: { label: string; close: string; children: ReactNode }) => {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape' || !open) return
    setOpen(false)
    toggle.current?.focus()
  }
  return (
    <div className={styles.searchWrap} onKeyDown={onKey}>
      <button ref={toggle} type="button" className={styles.tool} aria-expanded={open} aria-controls="site-search" onClick={() => setOpen(!open)}>
        {open ? <X className={styles.toolIcon} aria-hidden="true" strokeWidth={1.75} /> : <Search className={styles.toolIcon} aria-hidden="true" strokeWidth={1.75} />}
        <span className={styles.srOnly}>{open ? close : label}</span>
      </button>
      <div id="site-search" className={clsx(styles.searchPanel, open ? styles.panelOpen : styles.searchClosed)} inert={!open}>
        <div className={styles.searchInner}>{children}</div>
      </div>
    </div>
  )
}
