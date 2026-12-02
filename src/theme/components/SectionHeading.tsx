import type { ReactNode } from 'react'
import { clsx } from 'clsx'
import { ui } from './styles/ui'

/** A section's eyebrow, heading and lead, with an optional action beside them on wide screens. */
export const SectionHeading = ({ id, eyebrow, title, lead, action, dark = false, center = false }: { id?: string; eyebrow?: string; title: string; lead?: string; action?: ReactNode; dark?: boolean; center?: boolean }) => (
  <div className={clsx('flex flex-col gap-y-5 sm:flex-row sm:items-end sm:justify-between sm:gap-x-8', center && 'items-center text-center sm:flex-col sm:items-center')}>
    <div className={clsx('flex max-w-[44rem] flex-col gap-y-3', center && 'items-center')}>
      {eyebrow ? <p className={dark ? ui.eyebrowOnDark : ui.eyebrow}>{eyebrow}</p> : null}
      <h2 id={id} className={dark ? ui.h2OnDark : ui.h2}>
        {title}
      </h2>
      {lead ? <p className={dark ? ui.leadOnDark : ui.lead}>{lead}</p> : null}
    </div>
    {action ? <div className="shrink-0">{action}</div> : null}
  </div>
)
