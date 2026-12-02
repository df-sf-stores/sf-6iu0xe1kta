'use client'

import { clsx } from 'clsx'
import { ChevronDown } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { Link } from '@dripfunnel/storefront-core/theme'
import { header as styles } from '../styles/header'

/**
 * One desktop menu item: a link, and with `panel` a dropdown that opens on hover, on focus and from its chevron button,
 * and closes on Escape (focus goes back to the button). `wide` spreads the panel across the header as a mega menu.
 */
export const NavItem = ({ label, href, panel, toggleLabel, wide = false }: { label: string; href: string; panel?: ReactNode; toggleLabel?: string; wide?: boolean }) => {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const leaving = useRef<ReturnType<typeof setTimeout>>(undefined)
  const hovered = useRef(false)
  const show = (value: boolean) => {
    clearTimeout(leaving.current)
    setOpen(value)
  }
  if (!panel) {
    return (
      <div className={styles.navItem}>
        <Link href={href} className={styles.navLink}>
          {label}
        </Link>
      </div>
    )
  }
  return (
    <div
      className={wide ? styles.navItemWide : styles.navItem}
      onKeyDown={(e) => {
        if (e.key !== 'Escape' || !open) return
        show(false)
        toggle.current?.focus()
      }}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return
        hovered.current = true
        show(true)
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return
        hovered.current = false
        leaving.current = setTimeout(() => setOpen(false), 120)
      }}
      onBlur={() => {
        leaving.current = setTimeout(() => {
          if (!hovered.current) setOpen(false)
        }, 0)
      }}
      onFocus={() => clearTimeout(leaving.current)}
    >
      <Link href={href} className={styles.navLink}>
        {label}
      </Link>
      <button ref={toggle} type="button" className={styles.navToggle} aria-expanded={open} aria-label={toggleLabel} onClick={() => show(hovered.current || !open)}>
        <ChevronDown className={clsx(styles.chevron, open && styles.chevronOpen)} aria-hidden="true" strokeWidth={2} />
      </button>
      <div className={clsx(wide ? styles.megaPanel : styles.dropPanel, open ? styles.panelOpen : styles.panelClosed)} inert={!open}>
        {panel}
      </div>
    </div>
  )
}
