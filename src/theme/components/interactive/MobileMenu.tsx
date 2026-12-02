'use client'

import { clsx } from 'clsx'
import { Menu as MenuIcon, X } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { header as styles } from '../styles/header'

/**
 * The header's menu below desktop width: a drawer that slides in over a dimmed page. Focus moves into it on opening,
 * stays inside it (the two sentinels wrap Tab around), and returns to the menu button when it closes.
 */
export const MobileMenu = ({ label, close, title, children }: { label: string; close: string; title: string; children: ReactNode }) => {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLButtonElement>(null)
  const last = useRef<HTMLButtonElement>(null)
  const opened = useRef(false)

  useEffect(() => {
    // The drawer turns visible as its slide starts, so focus moves in a moment after.
    const later = open ? setTimeout(() => first.current?.focus(), 60) : undefined
    if (!open && opened.current) toggle.current?.focus()
    opened.current = open
    return () => clearTimeout(later)
  }, [open])

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) setOpen(false)
  }

  return (
    <div className={styles.menuWrap} onKeyDown={onKey}>
      <button ref={toggle} type="button" className={styles.menuButton} aria-expanded={open} aria-controls="site-drawer" onClick={() => setOpen(true)}>
        <MenuIcon className={styles.toolIcon} aria-hidden="true" strokeWidth={1.75} />
        <span className={styles.srOnly}>{label}</span>
      </button>
      <div className={clsx(styles.overlay, open ? styles.overlayOpen : styles.overlayClosed)} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="site-drawer" role="dialog" aria-modal="true" aria-label={title} inert={!open} className={clsx(styles.drawer, open ? styles.drawerOpen : styles.drawerClosed)}>
        <span tabIndex={open ? 0 : -1} onFocus={() => last.current?.focus()} />
        <div className={styles.drawerHead}>
          <p className={styles.drawerTitle}>{title}</p>
          <button ref={first} type="button" className={styles.tool} onClick={() => setOpen(false)}>
            <X className={styles.toolIcon} aria-hidden="true" strokeWidth={1.75} />
            <span className={styles.srOnly}>{close}</span>
          </button>
        </div>
        <div className={styles.drawerBody} onClick={() => setOpen(false)}>
          {children}
        </div>
        <div className={styles.drawerFoot}>
          <button ref={last} type="button" className={styles.drawerClose} onClick={() => setOpen(false)}>
            {close}
          </button>
        </div>
        <span tabIndex={open ? 0 : -1} onFocus={() => first.current?.focus()} />
      </div>
    </div>
  )
}
