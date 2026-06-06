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
        background: "#FFFFFF",
        border: "1px solid #E2E8F0",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 4px 24px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04)",
      }}
    >
      {/* Header */}
      <div style={{
        padding: "1rem 1.25rem",
        borderBottom: "1px solid #F1F5F9",
        background: "#F8FAFC",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <span
            style={{
              background: "rgba(29,78,216,0.08)",
              color: "#1D4ED8",
              fontSize: "0.62rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              padding: "2px 8px",
              borderRadius: "4px",
              textTransform: "uppercase",
              border: "1px solid rgba(29,78,216,0.16)",
            }}
          >
            ติดตั้งกระจกรถยนต์
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.68rem", color: "#10B981", fontWeight: 600 }}>
            <span
              className="animate-pulse-green"
              style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10B981", display: "inline-block" }}
            />
            LIVE
          </span>
        </div>
        <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#0F172A", margin: 0, lineHeight: 1.4 }}>
          เปลี่ยนกระจกหน้า Toyota Camry 2020
        </p>
        <p style={{ fontSize: "0.75rem", color: "#94A3B8", margin: "4px 0 0", display: "flex", gap: "12px" }}>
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
                  ? "rgba(16,185,129,0.06)"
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
                  color: isLowest ? "#10B981" : "#CBD5E1",
                  fontWeight: 700,
                  fontFamily: "var(--font-mono)",
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: "0.82rem", color: isLowest ? "#0F172A" : "#64748B", fontWeight: isLowest ? 600 : 400 }}>
                  {bid.name}
                </span>
                <span style={{ fontSize: "0.68rem", color: "#CBD5E1", marginLeft: "8px" }}>
                  {bid.distance} km
                </span>
              </div>
              <span
                className="font-mono-price"
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: isLowest ? "#10B981" : "#94A3B8",
                  letterSpacing: "-0.02em",
                }}
              >
                {THB(bid.amount)}
              </span>
              {bid.isNew && (
                <span
                  style={{
                    marginLeft: "8px",
                    background: "rgba(16,185,129,0.12)",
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
          borderTop: "1px solid #F1F5F9",
          background: "rgba(16,185,129,0.04)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <TrendingDown size={14} color="#10B981" />
          <span style={{ fontSize: "0.72rem", color: "#94A3B8", fontWeight: 500 }}>Bid ดีที่สุดตอนนี้</span>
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
        background: "#FFFFFF",
      }}
    >
      {/* Subtle grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(29,78,216,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(29,78,216,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "56px 56px",
          pointerEvents: "none",
        }}
      />

      {/* Blue glow top-left */}
      <div
        style={{
          position: "absolute",
          top: "-15%",
          left: "-8%",
          width: "640px",
          height: "640px",
          background: "radial-gradient(circle, rgba(29,78,216,0.06) 0%, transparent 65%)",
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
          background: "radial-gradient(circle, rgba(29,78,216,0.04) 0%, transparent 65%)",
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
              <div style={{ width: "28px", height: "2px", background: "#1D4ED8", borderRadius: "1px" }} />
              <span
                style={{
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  color: "#1D4ED8",
                  textTransform: "uppercase",
                }}
              >
                SMART BIDDING PLATFORM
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
                color: "#0F172A",
                margin: "0 0 0.5rem",
                textTransform: "uppercase",
              }}
            >
              โพสต์งาน
              <br />
              <span style={{ color: "#1D4ED8" }}>รับ BIDS</span>
            </h1>
            <h2
              className="font-display animate-fade-up-delay-1"
              style={{
                fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
                fontWeight: 800,
                lineHeight: 0.92,
                letterSpacing: "-0.02em",
                color: "rgba(15,23,42,0.1)",
                margin: "0 0 2rem",
                textTransform: "uppercase",
              }}
            >
              เลือกเอง
            </h2>

            {/* Subheading */}
            <p
              className="animate-fade-up-delay-2"
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.8,
                color: "#64748B",
                maxWidth: "460px",
                margin: "0 0 2.5rem",
              }}
            >
              อู่โพสต์งาน — ช่าง freelance ในพื้นที่<br />
              ส่ง bids มาให้คุณ{" "}
              <span style={{ color: "#0F172A", fontWeight: 600 }}>เปรียบเทียบราคา</span>{" "}
              และ{" "}
              <span style={{ color: "#0F172A", fontWeight: 600 }}>เลือกช่างที่ใช่</span>{" "}
              ได้เอง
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
                  background: "#1D4ED8",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  padding: "0.8rem 1.75rem",
                  borderRadius: "8px",
                  textDecoration: "none",
                  letterSpacing: "0.01em",
                  boxShadow: "0 4px 16px rgba(29,78,216,0.3)",
                  transition: "transform 0.15s, box-shadow 0.15s, background 0.15s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = "translateY(-2px)"
                  el.style.boxShadow = "0 8px 24px rgba(29,78,216,0.4)"
                  el.style.background = "#1E40AF"
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = "translateY(0)"
                  el.style.boxShadow = "0 4px 16px rgba(29,78,216,0.3)"
                  el.style.background = "#1D4ED8"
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
                  color: "#0F172A",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  padding: "0.8rem 1.75rem",
                  borderRadius: "8px",
                  textDecoration: "none",
                  border: "1px solid #E2E8F0",
                  transition: "border-color 0.2s, background 0.2s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = "#CBD5E1"
                  el.style.background = "#F8FAFC"
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = "#E2E8F0"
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
                borderTop: "1px solid #E2E8F0",
              }}
            >
              {[
                { icon: <Zap size={14} color="#1D4ED8" />, value: "Real-time", label: "อัพเดท bids" },
                { icon: <MapPin size={14} color="#1D4ED8" />, value: "PostGIS", label: "ระยะทางแม่นยำ" },
                { icon: <BadgeCheck size={14} color="#1D4ED8" />, value: "ฟรี", label: "ค่าสมัคร" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    {item.icon}
                    <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#0F172A" }}>{item.value}</span>
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "#94A3B8" }}>{item.label}</div>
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
              <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.16em", color: "#CBD5E1", textTransform: "uppercase" }}>
                ตัวอย่าง Live Auction
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.7rem", color: "#94A3B8" }}>
                <TrendingDown size={12} />
                ช่างกำลัง bid
              </span>
            </div>
            <BidTicker />
            <p style={{ fontSize: "0.75rem", color: "#94A3B8", textAlign: "center", lineHeight: 1.7 }}>
              ช่างหลายคน bid แข่งกัน — คุณเห็นราคาและระยะทางแบบ live<br />
              เปรียบเทียบแล้วเลือก bid ที่คุ้มค่าที่สุดได้เอง
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
