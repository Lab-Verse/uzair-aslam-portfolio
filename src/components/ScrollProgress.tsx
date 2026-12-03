import { motion, useReducedMotion, useScroll } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduce = useReducedMotion()

  return reduce ? null : <motion.div style={{ scaleX: scrollYProgress }} className="scroll-progress" aria-hidden="true" />
}
