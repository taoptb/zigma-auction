"use client"

import { useEffect, useRef, useState } from "react"

const STATS = [
  { value: 2847,  suffix: "+", label: "งานที่เสร็จแล้ว",  sublabel: "total jobs completed" },
  { value: 1203,  suffix: "+", label: "ช่างในระบบ",        sublabel: "registered technicians" },
  { value: 23,    suffix: "",  label: "จังหวัดที่ให้บริการ", sublabel: "provinces covered" },
  { value: 98,    suffix: "%", label: "ความพึงพอใจ",        sublabel: "customer satisfaction" },
]

function useCountUp(target: number, duration = 1800) {
  const [current, setCurrent] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const tick = (now: number) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            const ease = 1 - Math.pow(1 - progress, 3)
            setCurrent(Math.floor(ease * target))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, duration])

  return { current, ref }
}

function StatItem({ value, suffix, label, sublabel }: typeof STATS[0]) {
  const { current, ref } = useCountUp(value)

  return (
    <div
      ref={ref}
      style={{
        textAlign: "center",
        padding: "2rem 1.5rem",
        borderRight: "1px solid rgba(255,255,255,0.06)",
        flex: 1,
      }}
    >
      <div
        className="font-display font-mono-price"
        style={{
          fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
          fontWeight: 800,
          color: "#F59E0B",
          lineHeight: 1,
          letterSpacing: "-0.03em",
          marginBottom: "0.5rem",
        }}
      >
        {current.toLocaleString("th-TH")}
        <span style={{ fontSize: "0.6em", color: "#FCD34D" }}>{suffix}</span>
      </div>
      <div style={{ fontSize: "1rem", fontWeight: 600, color: "#EDF2FF", marginBottom: "4px" }}>
        {label}
      </div>
      <div style={{ fontSize: "0.72rem", color: "#3D4F6B", letterSpacing: "0.06em", textTransform: "uppercase" }}>
        {sublabel}
      </div>
    </div>
  )
}

export default function Stats() {
  return (
    <section
      id="stats"
      style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        background: "rgba(13,22,38,0.6)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Amber accent line */}
      <div style={{ height: "2px", background: "linear-gradient(90deg, transparent, #F59E0B 30%, #FCD34D 50%, #F59E0B 70%, transparent)", marginBottom: "0" }} />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        {STATS.map((s, i) => (
          <StatItem key={s.label} {...s} />
        ))}
      </div>
    </section>
  )
}
