'use client'

import { m } from 'framer-motion'

interface FadeInProps {
  children: React.ReactNode
  delay?: number
  className?: string
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  id?: string
}

const DIRECTION_OFFSETS = {
  up: { y: 24, x: 0 },
  down: { y: -24, x: 0 },
  left: { y: 0, x: 24 },
  right: { y: 0, x: -24 },
  none: { y: 0, x: 0 },
} as const

export function FadeIn({ children, delay = 0, className, direction = 'up', id }: FadeInProps) {
  const { y, x } = DIRECTION_OFFSETS[direction]

  return (
    <m.div
      initial={{ opacity: 1, y: 0, x: 0 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay }}
      className={className}
      id={id}
    >
      {children}
    </m.div>
  )
}
