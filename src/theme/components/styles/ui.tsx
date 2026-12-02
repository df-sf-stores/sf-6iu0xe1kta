import { clsx } from 'clsx'

// The design system's shared Tailwind classes: layout, type, buttons and badges (storefront ARCHITECTURE §3.4 "Classes").
const focusRing = clsx('focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[3px]')
const focusOnDark = clsx('focus-visible:[outline:2px_solid_var(--color-court-ink)] focus-visible:outline-offset-[3px]')
const buttonShape = clsx(
  'inline-flex min-h-12 items-center justify-center gap-x-2 rounded-button px-6 py-0 text-[15px] font-semibold leading-[1.2] no-underline whitespace-nowrap',
  'transition-[background-color,color,box-shadow,transform] duration-200 ease-out motion-reduce:transition-none active:translate-y-px',
)
const badgeShape = clsx('inline-flex items-center gap-x-1 rounded-button px-2.5 py-1 text-[11px] font-bold leading-none tracking-[0.06em] uppercase')

export const ui = {
  container: clsx('mx-auto box-border w-full max-w-[1320px] px-4 sm:px-6 lg:px-10'),
  section: clsx('py-14 sm:py-16 lg:py-24'),
  sectionTight: clsx('py-10 sm:py-12 lg:py-16'),
  eyebrow: clsx('m-0 inline-flex items-center gap-x-2 text-[12px] font-bold tracking-[0.16em] text-accent uppercase'),
  eyebrowOnDark: clsx('m-0 inline-flex items-center gap-x-2 text-[12px] font-bold tracking-[0.16em] text-sun uppercase'),
  h2: clsx('m-0 font-heading text-h2 font-normal tracking-[-0.01em] text-ink [text-wrap:balance]'),
  h2OnDark: clsx('m-0 font-heading text-h2 font-normal tracking-[-0.01em] text-court-ink [text-wrap:balance]'),
  lead: clsx('m-0 max-w-[60ch] text-lead text-muted'),
  leadOnDark: clsx('m-0 max-w-[60ch] text-lead text-court-muted'),
  primary: clsx(buttonShape, focusRing, 'bg-ink text-bg shadow-soft hover:bg-court-raised'),
  secondary: clsx(buttonShape, focusRing, 'border border-ink/20 bg-surface text-ink hover:border-ink hover:bg-soft'),
  ghost: clsx(buttonShape, focusRing, 'bg-transparent px-2 text-ink underline decoration-sun decoration-2 underline-offset-[6px] hover:decoration-ink'),
  sun: clsx(buttonShape, focusOnDark, 'bg-sun text-sun-ink shadow-soft hover:bg-sun-soft'),
  light: clsx(buttonShape, focusOnDark, 'border border-court-ink/40 bg-transparent text-court-ink hover:border-court-ink hover:bg-court-ink/10'),
  icon: clsx('h-5 w-5 shrink-0'),
  iconSmall: clsx('h-4 w-4 shrink-0'),
  badgeNeutral: clsx(badgeShape, 'bg-ink text-bg'),
  badgeTrust: clsx(badgeShape, 'bg-trust-soft text-trust'),
  badgeSun: clsx(badgeShape, 'bg-sun text-sun-ink'),
  srOnly: clsx('absolute m-[-1px] h-px w-px overflow-hidden border-0 p-0 whitespace-nowrap [clip-path:inset(50%)]'),
}
