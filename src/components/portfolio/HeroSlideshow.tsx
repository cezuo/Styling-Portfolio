import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type WheelEvent as ReactWheelEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { SLIDE_DURATION, slides } from '../../data/portfolio'
import { cn } from '../../lib/utils'

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 1,
  }),
  center: {
    x: '0%',
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-100%' : '100%',
    opacity: 1,
  }),
}

type HeroSlideshowProps = {
  activeSlide: number
  slideDirection: number
  onSelectSlide: (index: number) => void
  onChangeSlide: (direction: number) => void
}

export function HeroSlideshow({ activeSlide, slideDirection, onSelectSlide, onChangeSlide }: HeroSlideshowProps) {
  const reducedMotion = useReducedMotion()
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const wheelLocked = useRef(false)

  useEffect(() => {
    if (reducedMotion) return

    const timer = window.setTimeout(() => onChangeSlide(1), SLIDE_DURATION)
    return () => window.clearTimeout(timer)
  }, [activeSlide, onChangeSlide, reducedMotion])

  function handleHeroPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return

    swipeStart.current = { x: event.clientX, y: event.clientY }

    if (event.pointerType !== 'mouse') {
      event.currentTarget.setPointerCapture(event.pointerId)
    }
  }

  function handleHeroPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const start = swipeStart.current
    swipeStart.current = null

    if (!start) return

    const distanceX = event.clientX - start.x
    const distanceY = event.clientY - start.y

    if (Math.abs(distanceX) < 48 || Math.abs(distanceX) < Math.abs(distanceY)) return

    onChangeSlide(distanceX < 0 ? 1 : -1)
  }

  function handleHeroWheel(event: ReactWheelEvent<HTMLDivElement>) {
    if (Math.abs(event.deltaX) < 24 || Math.abs(event.deltaX) < Math.abs(event.deltaY) || wheelLocked.current) return

    wheelLocked.current = true
    onChangeSlide(event.deltaX < 0 ? 1 : -1)

    window.setTimeout(() => {
      wheelLocked.current = false
    }, 650)
  }

  function goToSlide(index: number) {
    if (index === activeSlide) return
    onSelectSlide(index)
  }

  const slide = slides[activeSlide]

  return (
    <section className="hero-section">
      <div
        className="hero-slideshow"
        onPointerDown={handleHeroPointerDown}
        onPointerUp={handleHeroPointerUp}
        onPointerCancel={() => { swipeStart.current = null }}
        onWheel={handleHeroWheel}
      >
        <AnimatePresence initial={false} custom={slideDirection} mode="sync">
          <motion.div
            key={slide.number}
            className="hero-slide"
            custom={slideDirection}
            variants={slideVariants}
            initial={reducedMotion ? false : 'enter'}
            animate="center"
            exit={reducedMotion ? undefined : 'exit'}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-slide__paper" aria-hidden="true" />
            <motion.img
              className={cn('hero-slide__photo', slide.number === '01' && 'hero-slide__photo--first')}
              src={slide.image}
              alt={slide.alt}
              style={{ objectFit: slide.fit, objectPosition: slide.position }}
              initial={reducedMotion ? false : { scale: 1.06, opacity: 0.92 }}
              animate={reducedMotion ? undefined : { scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </AnimatePresence>

        <div className="hero-slideshow__controls" aria-label="Choose slideshow image">
          {slides.map((item, index) => (
            <button
              key={item.number}
              type="button"
              className={cn('slide-dot', activeSlide === index && 'slide-dot--active')}
              onClick={() => goToSlide(index)}
              aria-label={`Show slide ${index + 1}`}
              aria-pressed={activeSlide === index}
            />
          ))}
        </div>

        <div className="hero-slideshow__loader" aria-hidden="true">
          <svg viewBox="0 0 36 36" role="presentation">
            <circle className="hero-slideshow__loader-track" cx="18" cy="18" r="15" pathLength="1" />
            {!reducedMotion && (
              <circle
                key={slide.number}
                className="hero-slideshow__loader-progress"
                cx="18"
                cy="18"
                r="15"
                pathLength="1"
              />
            )}
          </svg>
        </div>
      </div>
    </section>
  )
}
