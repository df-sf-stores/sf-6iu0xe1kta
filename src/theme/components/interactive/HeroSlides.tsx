'use client'

import { useEffect, useState } from 'react'
import { clsx } from 'clsx'
import { Pause, Play } from 'lucide-react'
import { useReducedMotion, useStorefront } from '@dripfunnel/storefront-core/theme'
import { home as styles } from '../styles/home'
import hero from '../../styles/hero.module.css'

/** Each slide's photo, as its class in hero.module.css; the photos are scenery, so the banner's words stay put. */
const slides = [hero.shoes, hero.fit, hero.craft, hero.shelf]
const every = 6000

/**
 * The home banner's background slider: the photos cross-fade every few seconds, and stop while a pointer or focus is
 * on the banner, when the shopper pauses them, or when they asked for reduced motion (WCAG 2.2.2).
 */
export const HeroSlides = () => {
  const { t } = useStorefront()
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(0)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  // Only the first photo is in the page's first paint; the rest download once the page is running.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  const running = ready && !paused && !held && !reduced
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setShown((s) => (s + 1) % slides.length), every)
    return () => clearInterval(timer)
  }, [running])

  return (
    <>
      <div className={styles.heroSlides} aria-hidden="true">
        {slides.map((photo, i) => (
          <div key={photo} className={clsx(hero.slide, (i === 0 || ready) && photo, i === shown && hero.active)} />
        ))}
      </div>
      <div className={styles.heroControls} role="group" aria-label={t('home.hero.slides')} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        {slides.map((photo, i) => (
          <button
            key={photo}
            type="button"
            className={clsx(styles.heroDot, i === shown && styles.heroDotOn)}
            aria-label={t('home.hero.slide', { number: i + 1, count: slides.length })}
            aria-pressed={i === shown}
            onClick={() => setShown(i)}
          />
        ))}
        {reduced ? null : (
          <button type="button" className={styles.heroPause} aria-label={paused ? t('home.hero.play') : t('home.hero.pause')} onClick={() => setPaused((p) => !p)}>
            {paused ? <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />}
          </button>
        )}
      </div>
    </>
  )
}
