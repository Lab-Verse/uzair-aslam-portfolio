import { motion } from 'framer-motion'
import useMotionPreference from './useMotionPreference'
import { Box, Braces, Cable, Cloud, Network, Router, Server } from 'lucide-react'
import type { Project } from '../data/content'

const cloudSteps = [
  { label: 'Provision', Icon: Braces },
  { label: 'Orchestrate', Icon: Box },
  { label: 'Linux sandbox', Icon: Cloud },
]

const labSteps = [
  { label: 'Router', Icon: Router },
  { label: 'Lab topology', Icon: Network },
  { label: 'Host', Icon: Server },
  { label: 'Switch', Icon: Cable },
]

export default function ProjectArt({ variant }: { variant: Project['id'] }) {
  const reduce = useMotionPreference()
  const nodes = variant === 'cloud' ? cloudSteps : labSteps

  return (
    <motion.div
      className={'project-art project-art-' + variant}
      aria-hidden="true"
      initial={reduce ? false : 'start'}
      whileInView="ready"
      viewport={{ once: true, amount: 0.4 }}
    >
      <div className="project-graph">
        <motion.div className="project-traces" variants={{ start: { scaleX: 0.35, opacity: 0.5 }, ready: { scaleX: 1, opacity: 1 } }}
          transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }} />
        {nodes.map(({ label, Icon }, index) => (
          <motion.div
            className="diagram-node"
            key={label}
            variants={{ start: { y: 11, opacity: 0.7 }, ready: { y: 0, opacity: 1 } }}
            transition={{ duration: reduce ? 0 : 0.46, delay: reduce ? 0 : index * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            <span><Icon size={24} strokeWidth={1.55} /></span>
            <span>{label}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
