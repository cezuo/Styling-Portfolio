import { motion, useReducedMotion } from 'framer-motion'

export function MotionSignature() {
  const reducedMotion = useReducedMotion()

  return (
    <div className="motion-signature">
      <motion.div
        className="motion-signature__inner"
        animate={reducedMotion ? undefined : { y: [0, -5, 0], rotate: [0, 0.35, 0] }}
        transition={{ duration: 11, ease: 'easeInOut', repeat: Infinity }}
      >
        <svg className="motion-signature__svg" viewBox="0 0 840 520" role="img" aria-labelledby="motion-signature-title">
          <title id="motion-signature-title">Sebastian Wagnac</title>
          <motion.path
            className="motion-signature__path"
            d="M126 366C84 250 144 120 292 62C430 8 602 58 672 156C736 246 688 328 598 306C502 280 470 208 520 148C570 88 674 112 708 190C742 274 682 350 586 356C460 366 360 308 300 236"
            initial={reducedMotion ? { pathLength: 1, opacity: 0.9 } : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            className="motion-signature__path motion-signature__path--inner"
            d="M260 350C216 274 244 176 350 126C450 78 575 118 612 196C642 260 600 312 526 302C440 290 412 232 448 188"
            initial={reducedMotion ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.7 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            className="motion-signature__path motion-signature__path--flourish"
            d="M288 338C360 374 498 396 650 352C700 338 736 344 706 370C664 406 582 430 480 410C392 394 320 360 288 338"
            initial={reducedMotion ? { pathLength: 1, opacity: 0.8 } : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.8 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="motion-signature__name">Sebastian Wagnac</span>
        <span className="motion-signature__meta">Styling + visual direction</span>
      </motion.div>
    </div>
  )
}
