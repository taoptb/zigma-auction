"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle, Users, MapPin, Star } from "lucide-react"

const STATS = [
  {
    icon: CheckCircle,
    value: 2847,
    suffix: "+",
    label: "งานที่เสร็จแล้ว",
    sublabel: "total jobs completed",
    color: "#10B981",
  },
  {
    icon: Users,
    value: 1203,
    suffix: "+",
    label: "ช่างในระบบ",
    sublabel: "registered technicians",
    color: "#E8B613",
  },
  {
    icon: MapPin,
    value: 23,
    suffix: "",
    label: "จังหวัดที่ให้บริการ",
    sublabel: "provinces covered",
    color: "#3B82F6",
  },
  {
    icon: Star,
    value: 98,
    suffix: "%",
    label: "ความพึงพอใจ",
    sublabel: "customer satisfaction",
    color: "#E8B613",
  },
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

function StatItem({ icon: IconComp, value, suffix, label, sublabel, color }: typeof STATS[0]) {
  const { current, ref } = useCountUp(value)

  return (
    <div
      ref={ref}
      style={{
        textAlign: "center",
        padding: "2.5rem 2rem",
        flex: 1,
        position: "relative",
        borderRight: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      {/* Icon */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "1rem",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            background: `${color}12`,
            border: `1px solid ${color}22`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <IconComp size={18} color={color} strokeWidth={1.75} />
        </div>
      </div>

      {/* Number */}
      <div
        className="font-display font-mono-price"
        style={{
          fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
          fontWeight: 800,
          color,
          lineHeight: 1,
          letterSpacing: "-0.03em",
          marginBottom: "0.5rem",
        }}
      >
        {current.toLocaleString("th-TH")}
        <span style={{ fontSize: "0.55em", opacity: 0.7 }}>{suffix}</span>
      </div>

      <div style={{ fontSize: "1rem", fontWeight: 600, color: "#EDF2FF", marginBottom: "4px" }}>
        {label}
      </div>
      <div style={{ fontSize: "0.68rem", color: "#3D4F6B", letterSpacing: "0.08em", textTransform: "uppercase" }}>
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
        background: "rgba(13,22,38,0.55)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Top accent line */}
      <div
        style={{
          height: "2px",
          background: "linear-gradient(90deg, transparent 0%, #E8B613 30%, rgba(232,182,19,0.6) 50%, #E8B613 70%, transparent 100%)",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        {STATS.map((s) => (
          <StatItem key={s.label} {...s} />
        ))}
      </div>
    </section>
  )
}
