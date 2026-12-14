import { useRef, type ReactNode } from 'react'
import { Image as ImageIcon } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

import { cn } from '../../lib/utils'

export function LogoMark() {
  return <span className="site-name-mark">Sebastian Wagnac</span>
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.6" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function SectionIntro({ kicker, title, copy }: { kicker: string; title: string; copy?: string }) {
  return (
    <div className="section-intro">
      <p className="eyebrow">{kicker}</p>
      <h2>{title}</h2>
      {copy && <p className="section-intro__copy">{copy}</p>}
    </div>
  )
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 32 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function PlaceholderImage({
  tone,
  label,
  className,
  src,
  alt,
}: {
  tone: string
  label: string
  className?: string
  src?: string
  alt?: string
}) {
  const reducedMotion = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  return (
    <div ref={ref} className={cn('placeholder-frame', className)}>
      {src ? (
        <motion.img
          className="placeholder-photo"
          src={src}
          alt={alt ?? label}
          style={reducedMotion ? undefined : { y }}
        />
      ) : (
        <motion.div className={cn('placeholder-art', tone)} style={reducedMotion ? undefined : { y }}>
          <div className="placeholder-art__shape placeholder-art__shape--one" />
          <div className="placeholder-art__shape placeholder-art__shape--two" />
          <div className="placeholder-art__center">
            <ImageIcon className="size-5" strokeWidth={1.25} />
            <span>{label}</span>
          </div>
          <span className="placeholder-art__meta">Replace image</span>
        </motion.div>
      )}
    </div>
  )
}
