import { motion, useScroll } from 'framer-motion'
import useMotionPreference from './useMotionPreference'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduce = useMotionPreference()

  return reduce ? null : <motion.div style={{ scaleX: scrollYProgress }} className="scroll-progress" aria-hidden="true" />
}
