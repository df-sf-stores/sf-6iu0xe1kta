import type { ReactNode } from 'react'
import { Link } from '@dripfunnel/storefront-core/theme'
import { ui } from './styles/ui'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'sun' | 'light'

const variants: Record<ButtonVariant, string> = {
  primary: ui.primary,
  secondary: ui.secondary,
  ghost: ui.ghost,
  sun: ui.sun,
  light: ui.light,
}

/** A link styled as one of the design system's buttons; every action on the home page is one. */
export const ButtonLink = ({ href, variant = 'primary', children }: { href: string; variant?: ButtonVariant; children: ReactNode }) => (
  <Link href={href} className={variants[variant]}>
    {children}
  </Link>
)
