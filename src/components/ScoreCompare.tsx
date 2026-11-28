import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.35) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return { ref, visible }
}

function AnimatedScore({
  target,
  active,
  tone,
}: {
  target: number
  active: boolean
  tone: 'warn' | 'ok'
}) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    let frame = 0
    const start = performance.now()
    const duration = 1400

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(target * eased))
      if (p < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target])

  return (
    <div className={`score-dial score-dial--${tone}`}>
      <div
        className="score-dial__ring"
        style={{
          background: `conic-gradient(var(--dial-color) ${value * 3.6}deg, rgba(255,255,255,0.08) 0)`,
        }}
      >
        <div className="score-dial__core">
          <span className="score-dial__num">{value}</span>
          <span className="score-dial__unit">/ 100</span>
        </div>
      </div>
    </div>
  )
}

export function ScoreCompare() {
  const { ref, visible } = useInView()

  return (
    <div className="score-compare" ref={ref}>
      <article className="score-panel">
        <p className="score-panel__label">普通代理出口</p>
        <AnimatedScore target={38} active={visible} tone="warn" />
        <p className="score-panel__note">指纹噪点高 · 机房特征明显 · 易被降权</p>
      </article>
      <div className="score-compare__arrow" aria-hidden="true">
        <span>切换 LUCID</span>
      </div>
      <article className="score-panel score-panel--ok">
        <p className="score-panel__label">LUCID 纯净节点</p>
        <AnimatedScore target={94} active={visible} tone="ok" />
        <p className="score-panel__note">真人环境谱系 · 低污染出口 · 信任分稳定</p>
      </article>
    </div>
  )
}
