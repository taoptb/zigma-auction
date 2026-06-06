"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Store, Wrench, TrendingDown, MapPin, Zap, BadgeCheck } from "lucide-react"

// ---- Bid Ticker Data ----
interface Bid {
  id: number
  name: string
  amount: number
  distance: number
  isNew: boolean
}

const RESET_BIDS: Bid[] = [
  { id: 1, name: "ช่างสมชาย ก.", amount: 11500, distance: 2.3, isNew: false },
  { id: 2, name: "ช่างวิชัย ส.", amount: 10800, distance: 4.1, isNew: false },
  { id: 3, name: "ช่างอนุชา ร.", amount: 9900, distance: 1.8, isNew: false },
]

const INCOMING_BIDS = [
  { name: "ช่างธนา บ.", amount: 9200, distance: 3.2 },
  { name: "ช่างสุเทพ ว.", amount: 8600, distance: 0.9 },
  { name: "ช่างมาโนช ท.", amount: 8100, distance: 2.7 },
]

const THB = (n: number) => `฿${n.toLocaleString("th-TH")}`

function BidTicker() {
  const [bids, setBids] = useState<Bid[]>(RESET_BIDS)
  const [phase, setPhase] = useState(0)
  const [flashId, setFlashId] = useState<number | null>(null)

  useEffect(() => {
    if (phase >= INCOMING_BIDS.length) {
      const t = setTimeout(() => { setBids(RESET_BIDS); setPhase(0); setFlashId(null) }, 2800)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      const next: Bid = { ...INCOMING_BIDS[phase], id: Date.now(), isNew: true }
      setBids(prev => [next, ...prev.map(b => ({ ...b, isNew: false }))].slice(0, 5))
      setFlashId(next.id)
      setPhase(p => p + 1)
      setTimeout(() => setFlashId(null), 1400)
    }, 2600)
    return () => clearTimeout(t)
  }, [phase])

  const lowest = bids.reduce((m, b) => (b.amount < m.amount ? b : m), bids[0])

  return (
    <div
      style={{
        background: "rgba(13,22,38,0.92)",
        border: "1px solid rgba(255,255,255,0.09)",
        borderRadius: "16px",
        overflow: "hidden",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        boxShadow: "0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(232,182,19,0.06), inset 0 1px 0 rgba(255,255,255,0.04)",
      }}
    >
      {/* Header */}
      <div style={{
        padding: "1rem 1.25rem",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(0,0,0,0.2)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <span
            style={{
              background: "rgba(232,182,19,0.12)",
              color: "#E8B613",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              padding: "2px 8px",
              borderRadius: "4px",
              textTransform: "uppercase",
              border: "1px solid rgba(232,182,19,0.22)",
            }}
          >
            ติดตั้งกระจกรถยนต์
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.68rem", color: "#10B981", fontWeight: 600 }}>
            <span
              className="animate-pulse-amber"
              style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10B981", display: "inline-block" }}
            />
            LIVE
          </span>
        </div>
        <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#EDF2FF", margin: 0, lineHeight: 1.4 }}>
          เปลี่ยนกระจกหน้า Toyota Camry 2020
        </p>
        <p style={{ fontSize: "0.75rem", color: "#6B7A99", margin: "4px 0 0", display: "flex", gap: "12px" }}>
          <span>งบสูงสุด {THB(12000)}</span>
          <span>·</span>
          <span>บางนา, กรุงเทพฯ</span>
        </p>
      </div>

      {/* Bids list */}
      <div style={{ padding: "0.375rem 0" }}>
        {bids.map((bid, i) => {
          const isLowest = bid.id === lowest.id
          const isFlash = bid.id === flashId
          return (
            <div
              key={bid.id}
              className={bid.isNew ? "animate-bid-slide" : ""}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "0.55rem 1.25rem",
                borderLeft: `3px solid ${isLowest ? "#10B981" : "transparent"}`,
                background: isFlash
                  ? "rgba(16,185,129,0.1)"
                  : isLowest
                  ? "rgba(16,185,129,0.04)"
                  : "transparent",
                transition: "background 0.4s ease",
              }}
            >
              <span
                style={{
                  width: "20px",
                  fontSize: "0.68rem",
                  color: isLowest ? "#10B981" : "#3D4F6B",
                  fontWeight: 700,
                  fontFamily: "var(--font-mono)",
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: "0.82rem", color: isLowest ? "#EDF2FF" : "#9AA8C0", fontWeight: isLowest ? 600 : 400 }}>
                  {bid.name}
                </span>
                <span style={{ fontSize: "0.68rem", color: "#3D4F6B", marginLeft: "8px" }}>
                  {bid.distance} km
                </span>
              </div>
              <span
                className="font-mono-price"
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: isLowest ? "#10B981" : "#6B7A99",
                  letterSpacing: "-0.02em",
                }}
              >
                {THB(bid.amount)}
              </span>
              {bid.isNew && (
                <span
                  style={{
                    marginLeft: "8px",
                    background: "rgba(16,185,129,0.18)",
                    color: "#10B981",
                    fontSize: "0.58rem",
                    fontWeight: 700,
                    padding: "1px 5px",
                    borderRadius: "3px",
                    letterSpacing: "0.05em",
                  }}
                >
                  NEW
                </span>
              )}
            </div>
          )
        })}
      </div>

      {/* Footer — lowest bid */}
      <div
        style={{
          padding: "0.75rem 1.25rem",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(16,185,129,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <TrendingDown size={14} color="#10B981" />
          <span style={{ fontSize: "0.72rem", color: "#6B7A99", fontWeight: 500 }}>ราคา Bid ต่ำสุดตอนนี้</span>
        </div>
        <span
          className="font-mono-price animate-number-pop"
          key={lowest.amount}
          style={{ fontSize: "1.2rem", fontWeight: 700, color: "#10B981", letterSpacing: "-0.03em" }}
        >
          {THB(lowest.amount)}
        </span>
      </div>
    </div>
  )
}

// ---- Hero ----
export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "calc(100dvh - 68px)",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        padding: "5rem 1.5rem 4rem",
      }}
    >
      {/* Grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(232,182,19,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(232,182,19,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
          pointerEvents: "none",
        }}
      />

      {/* Amber glow top-left */}
      <div
        style={{
          position: "absolute",
          top: "-15%",
          left: "-8%",
          width: "640px",
          height: "640px",
          background: "radial-gradient(circle, rgba(232,182,19,0.07) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />
      {/* Blue glow bottom-right */}
      <div
        style={{
          position: "absolute",
          bottom: "-15%",
          right: "5%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1200px", margin: "0 auto", width: "100%", position: "relative" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center",
          }}
          className="grid-cols-1 lg:grid-cols-2"
        >
          {/* Left — Copy */}
          <div>
            {/* Eyebrow */}
            <div className="animate-fade-up" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.5rem" }}>
              <div style={{ width: "28px", height: "2px", background: "#E8B613", borderRadius: "1px" }} />
              <span
                style={{
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  color: "#E8B613",
                  textTransform: "uppercase",
                }}
              >
                REVERSE AUCTION PLATFORM
              </span>
            </div>

            {/* Main headline */}
            <h1
              className="font-display animate-fade-up-delay-1"
              style={{
                fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
                fontWeight: 800,
                lineHeight: 0.92,
                letterSpacing: "-0.02em",
                color: "#EDF2FF",
                margin: "0 0 0.5rem",
                textTransform: "uppercase",
              }}
            >
              ใครราคา
              <br />
              <span style={{ color: "#E8B613" }}>ต่ำสุด</span>
            </h1>
            <h2
              className="font-display animate-fade-up-delay-1"
              style={{
                fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
                fontWeight: 800,
                lineHeight: 0.92,
                letterSpacing: "-0.02em",
                color: "rgba(237,242,255,0.18)",
                margin: "0 0 2rem",
                textTransform: "uppercase",
              }}
            >
              ได้รับงาน
            </h2>

            {/* Subheading */}
            <p
              className="animate-fade-up-delay-2"
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.8,
                color: "#6B7A99",
                maxWidth: "460px",
                margin: "0 0 2.5rem",
              }}
            >
              อู่โพสต์งาน — ช่าง freelance แข่ง bid ราคา<br />
              ระบบเลือกช่างที่{" "}
              <span style={{ color: "#EDF2FF", fontWeight: 600 }}>เสนอราคาต่ำสุด</span>{" "}
              และอยู่{" "}
              <span style={{ color: "#EDF2FF", fontWeight: 600 }}>ใกล้ที่สุด</span>{" "}
              อัตโนมัติ
            </p>

            {/* CTA Buttons */}
            <div
              className="animate-fade-up-delay-3"
              style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}
            >
              <Link
                href="/register/garage"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#E8B613",
                  color: "#0A0F1E",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  padding: "0.8rem 1.75rem",
                  borderRadius: "8px",
                  textDecoration: "none",
                  letterSpacing: "0.01em",
                  boxShadow: "0 4px 24px rgba(232,182,19,0.35)",
                  transition: "transform 0.15s, box-shadow 0.15s, background 0.15s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = "translateY(-2px)"
                  el.style.boxShadow = "0 8px 32px rgba(232,182,19,0.48)"
                  el.style.background = "#F0C020"
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = "translateY(0)"
                  el.style.boxShadow = "0 4px 24px rgba(232,182,19,0.35)"
                  el.style.background = "#E8B613"
                }}
              >
                <Store size={16} />
                สำหรับอู่ / ร้าน
              </Link>
              <Link
                href="/register/technician"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "transparent",
                  color: "#EDF2FF",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  padding: "0.8rem 1.75rem",
                  borderRadius: "8px",
                  textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.15)",
                  transition: "border-color 0.2s, background 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = "rgba(255,255,255,0.3)"
                  el.style.background = "rgba(255,255,255,0.06)"
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = "rgba(255,255,255,0.15)"
                  el.style.background = "transparent"
                }}
              >
                <Wrench size={16} />
                สำหรับช่าง
              </Link>
            </div>

            {/* Trust indicators */}
            <div
              className="animate-fade-in"
              style={{
                display: "flex",
                gap: "2rem",
                marginTop: "2.5rem",
                paddingTop: "2rem",
                borderTop: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {[
                { icon: <Zap size={14} color="#E8B613" />, value: "Real-time", label: "อัพเดท bids" },
                { icon: <MapPin size={14} color="#E8B613" />, value: "PostGIS", label: "ระยะทางแม่นยำ" },
                { icon: <BadgeCheck size={14} color="#E8B613" />, value: "ฟรี", label: "ค่าสมัคร" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    {item.icon}
                    <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#EDF2FF" }}>{item.value}</span>
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "#6B7A99" }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Live Bid Ticker */}
          <div
            className="animate-fade-in"
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.16em", color: "#3D4F6B", textTransform: "uppercase" }}>
                ตัวอย่าง Live Auction
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.7rem", color: "#3D4F6B" }}>
                <TrendingDown size={12} />
                ราคากำลังลดลง
              </span>
            </div>
            <BidTicker />
            <p style={{ fontSize: "0.75rem", color: "#3D4F6B", textAlign: "center", lineHeight: 1.7 }}>
              ช่างหลายคน bid แข่งกัน — ราคายิ่งลด ยิ่งดีสำหรับอู่<br />
              ช่างที่ bid ต่ำสุด + ใกล้ที่สุด = ได้รับงาน
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
