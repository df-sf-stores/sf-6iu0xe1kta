import { clsx } from 'clsx'

// The contact page's Tailwind classes, by the names the theme's markup uses (storefront ARCHITECTURE §3.4 "Classes").
export const contact = {
  page: clsx('pt-10 pr-4 pb-14 pl-4 grid box-border w-[min(100%,1240px)] grid-cols-[minmax(0,1fr)] gap-y-8 gap-x-10 mx-auto min-[900px]:pt-14 min-[900px]:pr-8 min-[900px]:pl-8 min-[900px]:items-start min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'),
  intro: clsx('flex flex-col gap-y-3.5'),
  card: clsx('p-5 border border-line flex flex-col gap-y-4 rounded-card bg-surface min-[900px]:p-6'),
  cardTitle: clsx('m-0 font-heading text-[22px] font-[var(--heading-weight)] leading-[1.2] [text-transform:var(--heading-case)]'),
  list: clsx('m-0 grid gap-y-4'),
  item: clsx('flex items-start gap-x-3'),
  icon: clsx('mt-0.5 h-5 w-5 shrink-0 text-accent'),
  whatsappIcon: clsx('mt-0.5 h-5 w-5 shrink-0 fill-trust'),
  itemBody: clsx('m-0 flex min-w-0 flex-col gap-y-0.5'),
  value: clsx('m-0 text-[16px] text-ink wrap-anywhere'),
  valueLink: clsx('text-[16px] text-ink underline underline-offset-[3px] wrap-anywhere hover:text-accent focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[2px]'),
  actions: clsx('flex flex-wrap gap-3'),
  whatsappAction: clsx('py-0 px-5.5 inline-flex min-h-12 items-center gap-x-2 rounded-button bg-trust text-on-photo font-semibold no-underline hover:[filter:brightness(0.94)] focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[2px]'),
  secondaryAction: clsx('py-0 px-5.5 border border-line inline-flex min-h-12 items-center gap-x-2 rounded-button bg-surface text-ink font-semibold no-underline hover:bg-soft focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[2px]'),
  social: clsx('flex flex-wrap gap-2'),
  socialLink: clsx('py-0 px-4 border border-line inline-flex min-h-10 items-center rounded-button text-ink text-[14px] font-semibold capitalize no-underline hover:bg-soft focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[2px]'),
  formCard: clsx('p-5 border border-line flex flex-col gap-y-4 rounded-card bg-surface shadow-lift scroll-mt-28 min-[900px]:p-8'),
  row: clsx('grid gap-y-3.5 gap-x-3.5 min-[600px]:grid-cols-2'),
  summary: clsx('p-4 m-0 border border-line rounded-card bg-soft text-ink text-[15px] whitespace-pre-line wrap-anywhere'),
}
