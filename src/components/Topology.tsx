import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, Pause, Play } from 'lucide-react'
import useMotionPreference from './useMotionPreference'

type Point = { x: number; y: number }
type Layer = 'edge' | 'core' | 'access'
type Route = { from: Point; via: Point; to: Point; layer?: Layer }

const labels = {
  edge: { label: 'Edge', note: 'The edge connects a network to other networks and exchanges routes using BGP.' },
  core: { label: 'Core', note: 'The core carries traffic between parts of the network. MPLS can help direct it across a provider’s backbone.' },
  access: { label: 'Access', note: 'The access layer connects customers and devices to the wider network.' },
}

const nodes = {
  core: { x: 269, y: 174 },
  upper: { x: 369, y: 72 },
  west: { x: 89, y: 151 },
  east: { x: 448, y: 179 },
  lower: { x: 364, y: 283 },
  branch: { x: 152, y: 265 },
  cloud: { x: 160, y: 77 },
}

const routes: Route[] = [
  { from: nodes.west, via: { x: 167, y: 98 }, to: nodes.core, layer: 'edge' },
  { from: nodes.cloud, via: { x: 247, y: 100 }, to: nodes.core, layer: 'edge' },
  { from: nodes.core, via: { x: 273, y: 89 }, to: nodes.upper, layer: 'core' },
  { from: nodes.upper, via: { x: 463, y: 100 }, to: nodes.east, layer: 'core' },
  { from: nodes.core, via: { x: 361, y: 226 }, to: nodes.east, layer: 'core' },
  { from: nodes.branch, via: { x: 184, y: 191 }, to: nodes.core, layer: 'access' },
  { from: nodes.core, via: { x: 350, y: 209 }, to: nodes.lower, layer: 'access' },
  { from: nodes.branch, via: { x: 283, y: 313 }, to: nodes.lower },
  { from: nodes.cloud, via: { x: 268, y: 32 }, to: nodes.upper },
  { from: nodes.west, via: { x: 91, y: 224 }, to: nodes.branch },
  { from: nodes.lower, via: { x: 442, y: 261 }, to: nodes.east },
]

function drawTopology(ctx: CanvasRenderingContext2D, time: number, layer: Layer) {
  ctx.clearRect(0, 0, 530, 350)
  const { core } = nodes

  for (const radius of [42, 86, 129, 167]) {
    ctx.beginPath()
    ctx.setLineDash(radius === 42 ? [] : [2, 6])
    ctx.strokeStyle = radius === 42 ? '#9cbae15f' : '#96aadb45'
    ctx.lineWidth = 1
    ctx.arc(core.x, core.y, radius, 0, Math.PI * 2)
    ctx.stroke()
  }

  ctx.setLineDash([])
  ctx.strokeStyle = '#a2b0e03e'
  ctx.beginPath()
  ctx.moveTo(29, core.y)
  ctx.lineTo(501, core.y)
  ctx.moveTo(core.x, 6)
  ctx.lineTo(core.x, 343)
  ctx.stroke()

  for (const [index, { from, via, to, layer: routeLayer }] of routes.entries()) {
    const highlighted = routeLayer === layer
    ctx.beginPath()
    ctx.strokeStyle = highlighted ? '#dfffaa' : '#8899cd91'
    ctx.lineWidth = highlighted ? 2 : 1
    ctx.moveTo(from.x, from.y)
    ctx.quadraticCurveTo(via.x, via.y, to.x, to.y)
    ctx.stroke()

    if (highlighted) {
      const t = (time / (2400 + index * 95) + index * 0.22 + 0.25) % 1
      const point = (key: keyof Point) => (1 - t) ** 2 * from[key] + 2 * (1 - t) * t * via[key] + t ** 2 * to[key]
      ctx.beginPath()
      ctx.shadowColor = '#dfffaa'
      ctx.shadowBlur = 14
      ctx.fillStyle = '#f1ffd8'
      ctx.arc(point('x'), point('y'), 4, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
    }
  }

  const emphasis = { edge: nodes.west, core, access: nodes.lower }[layer]
  for (const point of Object.values(nodes)) {
    const isCore = point === core
    const selected = point === emphasis
    const { x, y } = point
    ctx.beginPath()
    ctx.arc(x, y, isCore ? 23 : 11, 0, Math.PI * 2)
    ctx.fillStyle = isCore ? '#32466a' : '#243652'
    ctx.strokeStyle = selected ? '#dfffaa' : '#8b9ac6'
    ctx.lineWidth = selected ? 1.5 : 1
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(x, y, isCore ? 6 : 3, 0, Math.PI * 2)
    ctx.fillStyle = selected ? '#e3ffb7' : '#c1cdf0'
    ctx.fill()
  }
}

export default function Topology() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  const onscreen = useRef(false)
  const frame = useRef(0)
  const previousTimestamp = useRef<number | undefined>(undefined)
  const [playing, setPlaying] = useState(true)
  const [layer, setLayer] = useState<Layer>('core')
  const reduced = useMotionPreference()

  useEffect(() => {
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!surface || !ctx) return
    const ratio = Math.min(devicePixelRatio || 1, 2)
    surface.width = 530 * ratio
    surface.height = 350 * ratio
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    drawTopology(ctx, reduced ? 0 : elapsed.current, layer)

    if (reduced || !playing) return

    const tick = (now: number) => {
      const difference = now - (previousTimestamp.current ?? now)
      if (previousTimestamp.current === undefined || difference >= 1000 / 32) {
        elapsed.current += difference
        previousTimestamp.current = now
        drawTopology(ctx, elapsed.current, layer)
      }
      frame.current = requestAnimationFrame(tick)
    }

    const syncAnimation = () => {
      cancelAnimationFrame(frame.current)
      previousTimestamp.current = undefined
      if (onscreen.current && !document.hidden) frame.current = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(([entry]) => {
      onscreen.current = entry.isIntersecting
      syncAnimation()
    })
    observer.observe(surface)
    document.addEventListener('visibilitychange', syncAnimation)

    return () => {
      cancelAnimationFrame(frame.current)
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncAnimation)
      onscreen.current = false
    }
  }, [layer, playing, reduced])

  return (
    <div className="topology">
      <div className="topology-header">
        <span><Activity size={17} aria-hidden="true" /> Network topology</span>
        {!reduced && (
          <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause topology animation' : 'Play topology animation'}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
        )}
      </div>
      <div className="topology-map" aria-hidden="true">
        <canvas ref={canvas} width="530" height="350" />
        <span className="node-label node-label-west">EDGE</span>
        <span className="node-label node-label-core">CORE</span>
        <span className="node-label node-label-upper">TRANSIT</span>
        <span className="node-label node-label-lower">ACCESS</span>
      </div>
      <div className="topology-footer">
        <div className="topology-controls" role="group" aria-label="Network layers">
          {(Object.keys(labels) as Layer[]).map((key) => (
            <button key={key} type="button" aria-pressed={layer === key} onClick={() => setLayer(key)}>{labels[key].label}</button>
          ))}
        </div>
        <div className="topology-note" aria-live="polite" aria-atomic="true">
          <motion.p key={layer} initial={reduced ? false : { y: 5, opacity: 0.87 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : 0.22 }}>
            {labels[layer].note}
          </motion.p>
        </div>
      </div>
    </div>
  )
}
