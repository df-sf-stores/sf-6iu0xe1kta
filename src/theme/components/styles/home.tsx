import { clsx } from 'clsx'

// The home page's sections (storefront ARCHITECTURE §3.4 "Classes").
const focus = clsx('focus-visible:[outline:2px_solid_var(--color-focus)] focus-visible:outline-offset-[3px]')
const tileShade = clsx('bg-[linear-gradient(0deg,var(--color-shade-80)_0%,var(--color-shade-40)_38%,var(--color-shade-0)_70%)]')

export const home = {
  // Hero
  hero: clsx('relative isolate overflow-hidden text-court-ink'),
  heroScrim: clsx('absolute inset-0'),
  heroSlides: clsx('absolute inset-0 overflow-hidden'),
  heroControls: clsx('absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-x-1 rounded-full bg-court/45 px-2 py-1 backdrop-blur-sm md:bottom-6'),
  heroDot: clsx('flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 after:block after:h-2 after:w-2 after:rounded-full after:bg-court-ink/55 after:transition-[width,background-color] after:duration-300 hover:after:bg-court-ink motion-reduce:after:transition-none', 'focus-visible:[outline:2px_solid_var(--color-court-ink)] focus-visible:outline-offset-[1px]'),
  heroDotOn: clsx('after:w-6 after:bg-sun hover:after:bg-sun'),
  heroPause: clsx('ml-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-court-ink/40 bg-transparent p-0 text-court-ink hover:bg-court-ink/10', 'focus-visible:[outline:2px_solid_var(--color-court-ink)] focus-visible:outline-offset-[1px]'),
  heroInner: clsx('relative flex min-h-[clamp(560px,88svh,780px)] flex-col justify-end pt-40 pb-12 md:min-h-[clamp(540px,74vh,740px)] md:justify-center md:py-24'),
  heroCopy: clsx('flex max-w-[36rem] flex-col items-start gap-y-5'),
  heroTitle: clsx('m-0 font-heading text-display font-normal tracking-[-0.015em] text-court-ink [text-wrap:balance]'),
  heroLead: clsx('m-0 max-w-[46ch] text-lead text-court-ink/90'),
  heroActions: clsx('flex w-full flex-col gap-3 pt-2 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:flex-wrap'),

  // Trust strip
  trust: clsx('border-b border-line bg-surface'),
  trustList: clsx('m-0 grid list-none grid-cols-2 gap-x-4 gap-y-6 p-0 py-8 lg:grid-cols-4 lg:gap-x-8'),
  trustItem: clsx('flex flex-col items-start gap-3 sm:flex-row sm:items-center'),
  trustIcon: clsx('flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sun-soft text-ink'),
  trustTitle: clsx('m-0 text-[15px] leading-[1.35] font-semibold text-ink'),
  trustBody: clsx('m-0 text-[13px] leading-[1.45] text-muted'),

  // Shop by category
  categories: clsx('m-0 mt-10 grid list-none grid-cols-2 gap-3 p-0 sm:gap-4 md:grid-cols-3 lg:gap-6'),
  category: clsx('group/cat relative block aspect-[4/5] overflow-hidden rounded-card bg-soft text-on-photo no-underline shadow-soft md:aspect-[5/4]', focus),
  categoryImage: clsx('absolute inset-0 block h-full w-full object-cover transition-transform duration-700 ease-out group-hover/cat:scale-[1.05] motion-reduce:transition-none'),
  categoryShade: clsx('absolute inset-0', tileShade),
  categoryCopy: clsx('absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5 lg:p-6'),
  categoryName: clsx('m-0 font-heading text-[19px] leading-[1.15] wrap-anywhere sm:text-[24px] lg:text-[28px]'),
  categoryArrow: clsx('hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-on-photo text-ink transition-transform duration-300 group-hover/cat:translate-x-1 motion-reduce:transition-none sm:flex'),
  categorySkeleton: clsx('block aspect-[4/5] rounded-card bg-soft animate-shimmer md:aspect-[5/4]'),

  // How it works
  how: clsx('bg-court text-court-ink'),
  howGrid: clsx('grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16'),
  howPicture: clsx('relative hidden aspect-[4/5] overflow-hidden rounded-card bg-court-raised lg:block'),
  howImage: clsx('absolute inset-0 block h-full w-full object-cover'),
  howBody: clsx('flex flex-col gap-10'),
  steps: clsx('m-0 grid list-none gap-4 p-0 sm:grid-cols-2 sm:gap-5'),
  step: clsx('flex flex-col gap-3 rounded-card border border-footer-line bg-court-raised p-6'),
  stepTop: clsx('flex items-center justify-between'),
  stepIcon: clsx('flex h-12 w-12 items-center justify-center rounded-full bg-sun text-sun-ink'),
  stepNumber: clsx('font-heading text-[36px] leading-none text-court-muted/60'),
  stepTitle: clsx('m-0 font-heading text-[22px] leading-[1.2] font-normal text-court-ink'),
  stepBody: clsx('m-0 text-[15px] leading-[1.6] text-court-muted'),
  howActions: clsx('flex flex-wrap gap-3'),

  // Product rails
  rail: clsx('mt-10'),
  state: clsx('mt-10 flex flex-col items-center gap-4 rounded-card border border-dashed border-line bg-surface px-6 py-12 text-center'),
  stateText: clsx('m-0 max-w-[48ch] text-muted'),

  // Shop by need
  needs: clsx('m-0 mt-10 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6'),
  need: clsx('group/need box-border flex h-full flex-col gap-4 rounded-card border border-line bg-surface p-6 text-ink no-underline shadow-soft transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:transition-none', focus),
  needIcon: clsx('flex h-14 w-14 items-center justify-center rounded-full bg-trust-soft text-trust'),
  needTitle: clsx('m-0 font-heading text-[22px] leading-[1.2] font-normal'),
  needBody: clsx('m-0 flex-1 text-[15px] leading-[1.6] text-muted'),
  needMore: clsx('inline-flex items-center gap-2 text-[14px] font-semibold text-accent group-hover/need:underline underline-offset-4'),

  // Spotlight
  spotlight: clsx('mt-10 grid overflow-hidden rounded-card border border-line bg-surface shadow-soft md:grid-cols-2 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]'),
  spotPicture: clsx('relative aspect-square bg-soft'),
  spotImage: clsx('absolute inset-0 block h-full w-full object-cover'),
  spotCopy: clsx('flex flex-col items-start justify-center gap-5 p-6 sm:p-10 lg:p-14'),
  spotName: clsx('m-0 font-heading text-[28px] leading-[1.15] font-normal text-ink sm:text-[34px]'),
  spotPrice: clsx('inline-block [--df-price-size:22px] [--df-sealed-size:13px] [&::part(amount)]:font-bold [&::part(was)]:ml-2 [&::part(was)]:text-muted [&::part(tax)]:text-muted'),
  chips: clsx('m-0 flex list-none flex-wrap gap-2 p-0'),
  chip: clsx('inline-flex min-h-9 items-center gap-2 rounded-button bg-trust-soft px-3.5 text-[13px] font-semibold text-trust'),
  spotActions: clsx('flex flex-wrap gap-3 pt-1'),

  // Fit and FAQ
  fit: clsx('bg-soft'),
  fitGrid: clsx('grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16'),
  fitCopy: clsx('flex flex-col items-start gap-6'),
  fitList: clsx('m-0 flex list-none flex-col gap-3 p-0'),
  fitItem: clsx('flex items-start gap-3 text-[15px] leading-[1.6] text-ink-soft'),
  fitTick: clsx('mt-0.5 h-5 w-5 shrink-0 text-trust'),
  faq: clsx('flex flex-col gap-4'),
  faqRoot: clsx('flex flex-col'),
  faqGroupTitle: clsx('m-0 mb-4 font-heading text-h3 font-normal text-ink'),
  faqItems: clsx('m-0 flex list-none flex-col gap-3 p-0'),
  faqItem: clsx('group/faq rounded-card border border-line bg-surface shadow-soft open:shadow-lift'),
  faqQuestion: clsx('box-border flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[16px] font-semibold text-ink [&::marker]:hidden', focus),
  faqAnswer: clsx('flex flex-col gap-2 px-5 pb-5 text-[15px] leading-[1.65] text-muted'),
  faqLine: clsx('m-0'),
  faqLink: clsx('font-semibold text-accent underline underline-offset-4', focus),
  faqChevron: clsx('h-5 w-5 shrink-0 [fill:none] [stroke:currentcolor] [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2] transition-transform duration-200 group-open/faq:rotate-180 motion-reduce:transition-none'),

  // Join the club
  club: clsx('relative overflow-hidden rounded-card bg-sun px-6 py-12 text-center text-sun-ink sm:px-12 lg:py-16'),
  clubSun: clsx('pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sun-soft/50'),
  clubCopy: clsx('relative mx-auto flex max-w-[40rem] flex-col items-center gap-4'),
  clubEyebrow: clsx('m-0 text-[12px] font-bold tracking-[0.16em] text-sun-ink uppercase'),
  clubTitle: clsx('m-0 font-heading text-h2 font-normal'),
  clubBody: clsx('m-0 text-lead text-sun-ink/85'),
  clubActions: clsx('flex flex-wrap justify-center gap-3 pt-2'),
}
