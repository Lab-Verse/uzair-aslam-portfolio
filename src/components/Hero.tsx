import { motion } from 'framer-motion'
import useMotionPreference from './useMotionPreference'
import type { Variants } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { profile } from '../data/content'
import Topology from './Topology'

const sequence: Variants = { ready: { transition: { staggerChildren: 0.07 } } }
const entry: Variants = {
  start: { y: 22, opacity: 0.8 },
  ready: { y: 0, opacity: 1, transition: { duration: 0.59, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const reduce = useMotionPreference()

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero container">
        <motion.div className="hero-copy" variants={sequence} initial={reduce ? false : 'start'} animate="ready">
          <motion.p className="eyebrow hero-location" variants={entry}><MapPin size={16} aria-hidden="true" />{profile.location}</motion.p>
          <h1 id="hero-title">
            <motion.span variants={entry}>Muhammad</motion.span>
            <motion.span variants={entry}>Uzair Aslam<span className="hero-period">.</span></motion.span>
          </h1>
          <motion.div variants={entry}>
            <p className="hero-headline">{profile.headline}</p>
            <p className="hero-lede">{profile.intro}</p>
          </motion.div>
          <motion.div className="hero-actions" variants={entry}>
            <a className="button button-primary" href="#work">Explore my work <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="text-link" href={profile.linkedIn}>LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={reduce ? false : { y: 16, opacity: 0.8 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.64, delay: reduce ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <Topology />
        </motion.div>
      </div>
    </section>
  )
}
