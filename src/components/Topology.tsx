import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

type Point = { x: number; y: number }
type Route = { from: Point; via: Point; to: Point; active?: boolean }

const nodes = {
  core: { x: 268, y: 222 },
  upper: { x: 382, y: 106 },
  west: { x: 94, y: 193 },
  east: { x: 444, y: 222 },
  lower: { x: 349, y: 342 },
  edge: { x: 159, y: 322 },
  cloud: { x: 181, y: 107 },
}

const routes: Route[] = [
  { from: nodes.west, via: { x: 189, y: 136 }, to: nodes.core, active: true },
  { from: nodes.cloud, via: { x: 256, y: 141 }, to: nodes.core },
  { from: nodes.core, via: { x: 280, y: 125 }, to: nodes.upper, active: true },
  { from: nodes.upper, via: { x: 469, y: 141 }, to: nodes.east },
  { from: nodes.core, via: { x: 362, y: 281 }, to: nodes.east, active: true },
  { from: nodes.edge, via: { x: 190, y: 249 }, to: nodes.core },
  { from: nodes.core, via: { x: 353, y: 275 }, to: nodes.lower, active: true },
  { from: nodes.edge, via: { x: 260, y: 379 }, to: nodes.lower },
  { from: nodes.cloud, via: { x: 273, y: 67 }, to: nodes.upper },
  { from: nodes.west, via: { x: 93, y: 266 }, to: nodes.edge },
  { from: nodes.lower, via: { x: 429, y: 310 }, to: nodes.east },
]

function drawTopology(ctx: CanvasRenderingContext2D, time: number) {
  ctx.clearRect(0, 0, 530, 448)
  const { core } = nodes

  for (const radius of [62, 113, 167, 206]) {
    ctx.beginPath()
    ctx.setLineDash(radius === 62 ? [] : [2, 5])
    ctx.strokeStyle = radius === 62 ? '#8b7cc064' : '#b1a1ea45'
    ctx.lineWidth = 1
    ctx.arc(core.x, core.y, radius, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.setLineDash([])
  ctx.strokeStyle = '#a38cde41'
  ctx.beginPath()
  ctx.moveTo(30, core.y)
  ctx.lineTo(500, core.y)
  ctx.moveTo(core.x, 23)
  ctx.lineTo(core.x, 418)
  ctx.stroke()

  for (const [index, { from, via, to, active }] of routes.entries()) {
    ctx.beginPath()
    ctx.strokeStyle = active ? '#bdabffad' : '#a18ae866'
    ctx.lineWidth = active ? 1.6 : 1
    ctx.moveTo(from.x, from.y)
    ctx.quadraticCurveTo(via.x, via.y, to.x, to.y)
    ctx.stroke()

    if (active) {
      const t = (time / (2400 + index * 95) + index * 0.15 + 0.23) % 1
      const point = (key: keyof Point) => (1 - t) ** 2 * from[key] + 2 * (1 - t) * t * via[key] + t ** 2 * to[key]
      ctx.beginPath()
      ctx.shadowColor = '#daceff'
      ctx.shadowBlur = 15
      ctx.fillStyle = '#eaddff'
      ctx.arc(point('x'), point('y'), 3, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
    }
  }

  for (const [name, { x, y }] of Object.entries(nodes)) {
    const isCore = name === 'core'
    const outerRadius = isCore ? 30 : 14
    ctx.beginPath()
    ctx.arc(x, y, outerRadius, 0, Math.PI * 2)
    ctx.fillStyle = isCore ? '#544280' : '#3c2e5e'
    ctx.strokeStyle = isCore ? '#bca7ff' : '#a894e5'
    ctx.lineWidth = 1
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.arc(x, y, isCore ? 8 : 3.5, 0, Math.PI * 2)
    ctx.fillStyle = '#e3d5ff'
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
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    preference.addEventListener('change', onChange)
    return () => preference.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const surface = canvas.current
    const ctx = surface?.getContext('2d')
    if (!surface || !ctx) return
    const ratio = Math.min(devicePixelRatio || 1, 2)
    surface.width = 530 * ratio
    surface.height = 448 * ratio
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    drawTopology(ctx, reduced ? 0 : elapsed.current)

    if (reduced || !playing) return


    const tick = (now: number) => {
      elapsed.current += previousTimestamp.current === undefined ? 0 : now - previousTimestamp.current
      previousTimestamp.current = now
      drawTopology(ctx, elapsed.current)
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
      onscreen.current = false
      document.removeEventListener('visibilitychange', syncAnimation)
    }
  }, [playing, reduced])

  return (
    <div className="topology">
      <div className="topology-header">
        <span><i /> Interactive topology</span>
        {!reduced && (
          <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause topology animation' : 'Play topology animation'}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
        )}
      </div>
      <div className="topology-map" aria-hidden="true">
        <canvas ref={canvas} width="530" height="448" />
        <span className="node-label node-label-west">EDGE</span>
        <span className="node-label node-label-core">CORE</span>
        <span className="node-label node-label-upper">TRANSIT</span>
        <span className="node-label node-label-lower">ACCESS</span>
      </div>
      <div className="topology-footer"><span>Network engineering</span><span>Edge ↔ Core ↔ Access</span></div>
    </div>
  )
}
