import { useEffect, useRef } from 'react'

type Node = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  pulse: number
  clean: boolean
}

const NODE_COUNT = 42

export function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let nodes: Node[] = []
    let raf = 0
    let width = 0
    let height = 0
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (nodes.length === 0) {
        nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: 1.6 + Math.random() * 2.4,
          pulse: Math.random() * Math.PI * 2,
          clean: i % 5 !== 0,
        }))
      }
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height)

      const g = ctx.createRadialGradient(
        width * 0.55,
        height * 0.35,
        40,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.75,
      )
      g.addColorStop(0, 'rgba(18, 90, 72, 0.35)')
      g.addColorStop(0.45, 'rgba(7, 28, 24, 0.2)')
      g.addColorStop(1, 'rgba(7, 21, 18, 0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, width, height)

      for (const n of nodes) {
        n.x += n.vx
        n.y += n.vy
        n.pulse += 0.02
        if (n.x < -20) n.x = width + 20
        if (n.x > width + 20) n.x = -20
        if (n.y < -20) n.y = height + 20
        if (n.y > height + 20) n.y = -20
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist > 160) continue
          const alpha = (1 - dist / 160) * (a.clean && b.clean ? 0.42 : 0.12)
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = a.clean && b.clean
            ? `rgba(92, 255, 194, ${alpha})`
            : `rgba(255, 143, 107, ${alpha})`
          ctx.lineWidth = a.clean && b.clean ? 1.1 : 0.8
          ctx.stroke()
        }
      }

      for (const n of nodes) {
        const glow = 0.55 + Math.sin(n.pulse + t * 0.001) * 0.25
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + 6, 0, Math.PI * 2)
        ctx.fillStyle = n.clean
          ? `rgba(92, 255, 194, ${0.08 * glow})`
          : `rgba(255, 143, 107, ${0.07 * glow})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = n.clean
          ? `rgba(92, 255, 194, ${0.75 * glow})`
          : `rgba(255, 143, 107, ${0.65 * glow})`
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    resize()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="network-canvas" aria-hidden="true" />
}
