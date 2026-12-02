import { clsx } from 'clsx'

// The footer's Tailwind classes: columns on wide screens, accordions on phones (storefront ARCHITECTURE §3.4 "Classes").
const focus = clsx('focus-visible:[outline:2px_solid_var(--color-footer-ink)] focus-visible:outline-offset-[2px]')

export const footer = {
  footer: clsx('mt-auto bg-footer-bg text-footer-ink'),
  cta: clsx('border-b border-footer-line'),
  ctaInner: clsx('mx-auto box-border flex w-full max-w-[1320px] flex-col items-center gap-6 px-4 py-12 text-center sm:px-6 lg:flex-row lg:justify-between lg:px-10 lg:text-left'),
  ctaCopy: clsx('flex max-w-[40rem] flex-col gap-y-2'),
  ctaTitle: clsx('m-0 font-heading text-[28px] leading-[1.15] font-normal sm:text-[34px]'),
  ctaBody: clsx('m-0 text-[15px] text-footer-muted'),
  ctaActions: clsx('flex flex-wrap justify-center gap-3'),
  inner: clsx('mx-auto box-border w-full max-w-[1320px] px-4 pt-12 pb-8 sm:px-6 lg:px-10 lg:pt-16'),
  grid: clsx('grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))_minmax(0,1.3fr)] lg:gap-8'),
  brandBlock: clsx('flex flex-col items-center gap-y-4 text-center lg:items-start lg:text-left'),
  logoCard: clsx('inline-flex items-center rounded-tile bg-bg px-4 py-3 text-ink no-underline', focus),
  logo: clsx('block h-10 w-auto max-w-[200px] object-contain'),
  logoText: clsx('font-heading text-[24px] leading-none text-ink'),
  tagline: clsx('m-0 max-w-[34ch] text-[14px] leading-[1.6] text-footer-muted'),
  columns: clsx('hidden lg:contents'),
  column: clsx('flex flex-col gap-y-1'),
  heading: clsx('m-0 mb-2 text-[12px] font-bold tracking-[0.16em] text-footer-muted uppercase'),
  link: clsx('flex min-h-10 items-center text-[15px] text-footer-ink no-underline hover:text-sun', focus),
  accordions: clsx('flex flex-col border-t border-footer-line lg:hidden'),
  accordion: clsx('group/fold border-b border-footer-line'),
  summary: clsx('flex min-h-14 cursor-pointer list-none items-center justify-between text-[15px] font-semibold [&::marker]:hidden', focus),
  summaryIcon: clsx('h-5 w-5 transition-transform duration-200 group-open/fold:rotate-180 motion-reduce:transition-none'),
  foldBody: clsx('flex flex-col pb-4'),
  contact: clsx('flex flex-col gap-y-3'),
  contactButton: clsx('flex min-h-12 items-center gap-x-3 rounded-tile border border-footer-line px-4 text-[15px] text-footer-ink no-underline hover:border-footer-ink hover:bg-court-raised', focus),
  contactIcon: clsx('h-5 w-5 shrink-0 text-sun'),
  contactText: clsx('min-w-0 wrap-anywhere'),
  address: clsx('m-0 flex items-start gap-x-3 px-1 text-[14px] leading-[1.6] text-footer-muted not-italic'),
  trust: clsx('mt-12 mb-0 list-none px-0 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-footer-line py-5 text-[13px] text-footer-muted lg:justify-start'),
  trustItem: clsx('inline-flex items-center gap-x-2'),
  trustIcon: clsx('h-4 w-4 text-sun'),
  baseTools: clsx('flex flex-wrap items-center justify-center gap-4'),

  // Footer bottom bar. No background of its own: it sits inside <footer> and shows bg-footer-bg (--color-footer-bg).
  // Height on wide screens = padding-block x 2 + 24px content = 3 + 24 + 3 = 30px. Below 640px it stacks into two rows.
  bar: clsx('border-t border-[rgb(255_255_255/8%)]'),
  baseInner: clsx('mx-auto box-border flex w-full max-w-[1320px] flex-col items-center gap-2 px-4 py-2 text-[12px] leading-6 font-semibold text-[rgb(248_250_252/70%)] sm:flex-row sm:justify-between sm:gap-4 sm:px-6 sm:py-[3px] lg:px-10'),
  copyright: clsx('m-0 text-center'),
  baseEnd: clsx('flex min-w-0 flex-wrap items-center justify-center gap-x-4 gap-y-1'),
  cookies: clsx('block [--df-sealed-color:rgb(248_250_252/70%)] [&::part(button)]:m-0 [&::part(button)]:h-6 [&::part(button)]:cursor-pointer [&::part(button)]:border-0 [&::part(button)]:bg-transparent [&::part(button)]:px-1 [&::part(button)]:py-0 [&::part(button)]:text-[12px] [&::part(button)]:leading-6 [&::part(button)]:font-semibold [&::part(button)]:[font-family:inherit] [&::part(button)]:text-[rgb(248_250_252/70%)] [&::part(button):hover]:text-[#ff6633] [&::part(button):focus-visible]:text-[#ff6633] [&::part(button):focus-visible]:[outline:2px_solid_var(--color-footer-ink)] [&::part(button):focus-visible]:outline-offset-[2px]'),
  divider: clsx('block h-6 w-px shrink-0 bg-[rgb(248_250_252/35%)]'),
  powered: clsx('-mr-1.5 whitespace-nowrap'), // gap-4 (16px) minus 6px = the 10px between "Powered by" and the logo
  poweredSealed: clsx('-mr-1.5 block whitespace-nowrap [--df-sealed-muted:rgb(248_250_252/70%)] [&::part(line)]:text-[12px] [&::part(line)]:font-semibold [&::part(line)]:text-[rgb(248_250_252/70%)]'),
  brandLink: clsx('inline-flex items-center rounded-[2px] opacity-70 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none', focus),
  brandLogo: clsx('block h-auto w-[104px]'),
}
