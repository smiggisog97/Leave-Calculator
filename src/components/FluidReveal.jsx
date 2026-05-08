import { useRef, useState, Children } from 'react'
import { motion, useAnimation, useScroll, useTransform, useInView } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]
export const easeSmooth = [0.16, 1, 0.3, 1]

export function Reveal({ children, delay = 0, className = '', distance = 36, style = {} }) {
  const [done, setDone] = useState(false)
  return (
    <motion.div
      className={className}
      style={{ willChange: done ? 'auto' : 'transform, opacity', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', ...style }}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1.4, ease, delay }}
      onAnimationComplete={() => setDone(true)}
    >
      {children}
    </motion.div>
  )
}

export function RevealImage({ children, delay = 0, className = '' }) {
  const [done, setDone] = useState(false)
  return (
    <motion.div
      className={className}
      style={{ overflow: 'hidden', willChange: done ? 'auto' : 'transform, opacity', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1.4, ease, delay }}
      onAnimationComplete={() => setDone(true)}
    >
      {children}
    </motion.div>
  )
}

function RevealGridItem({ children, delay }) {
  const [done, setDone] = useState(false)
  return (
    <motion.div
      style={{ willChange: done ? 'auto' : 'transform, opacity', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1.4, ease, delay }}
      onAnimationComplete={() => setDone(true)}
    >
      {children}
    </motion.div>
  )
}

export function RevealGrid({ children, style = {}, baseDelay = 0, stagger = 0.1 }) {
  const items = Children.toArray(children)
  return (
    <div style={style}>
      {items.map((child, i) => (
        <RevealGridItem key={i} delay={baseDelay + i * stagger}>
          {child}
        </RevealGridItem>
      ))}
    </div>
  )
}

export function FadeUp({ children, delay = 0, className = '', distance = 10, style = {} }) {
  const [done, setDone] = useState(false)
  return (
    <motion.div
      className={className}
      style={{ willChange: done ? 'auto' : 'transform, opacity', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', ...style }}
      initial={{ opacity: 0, y: distance }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4, ease, delay }}
      onAnimationComplete={() => setDone(true)}
    >
      {children}
    </motion.div>
  )
}

export function HoverLift({ children, className = '', style = {}, lift = -3, shadow = '0 8px 24px rgba(0,0,0,0.10)' }) {
  return (
    <motion.div
      className={className}
      style={style}
      whileHover={{ y: lift, boxShadow: shadow }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease }}
    >
      {children}
    </motion.div>
  )
}
