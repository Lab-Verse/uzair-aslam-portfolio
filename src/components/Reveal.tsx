import { motion } from 'framer-motion'
import useMotionPreference from './useMotionPreference'
import type { ReactNode } from 'react'

export default function Reveal({
  children,
  delay = 0,
  distance = 24,
  className,
}: {
  children: ReactNode
  delay?: number
  distance?: number
  className?: string
}) {
  const reduce = useMotionPreference()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { y: distance }}
      animate={reduce ? { y: 0 } : undefined}
      whileInView={reduce ? undefined : { y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
