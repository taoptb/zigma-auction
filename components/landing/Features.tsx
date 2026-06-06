"use client"

import { Zap, MapPin, Shield, TrendingDown, Bell, Clock } from "lucide-react"

const FEATURES = [
  {
    icon: TrendingDown,
    color: "#1D4ED8",
    title: "Reverse Auction",
    desc: "ช่างแข่งเสนอราคาลง ไม่ใช่อู่ต่อราคาขึ้น — ระบบเดียวในตลาดไทย",
  },
  {
    icon: Zap,
    color: "#10B981",
    title: "Real-time Bids",
    desc: "ดู bids อัพเดทแบบ live ผ่าน Supabase Realtime — ไม่ต้อง refresh",
  },
  {
    icon: MapPin,
    color: "#3B82F6",
    title: "PostGIS Location",
    desc: "คำนวณระยะทางจาก GPS จริง ช่างที่อยู่ใกล้ที่สุดได้รับ priority",
  },
  {
    icon: Bell,
    color: "#8B5CF6",
    title: "Push Notification",
    desc: "แจ้งเตือนทันทีเมื่อ bid เข้า, ถูก outbid, หรืออู่ accept งาน",
  },
  {
    icon: Shield,
    color: "#F43F5E",
    title: "ปลอดภัย 100%",
    desc: "Supabase Auth + RLS Policy ทุก query ปลอดภัยระดับ row-level",
  },
  {
    icon: Clock,
    color: "#1D4ED8",
    title: "Auto-close Bids",
    desc: "ระบบปิด bid อัตโนมัติตาม deadline ผ่าน Vercel Cron ทุก 5 นาที",
  },
]

export default function Features() {
  return (
    <section
      id="features"
      style={{
        padding: "7rem 1.5rem",
        borderTop: "1px solid #E2E8F0",
        background: "#F8FAFC",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle blue glow */}
      <div
        style={{
          position: "absolute",
          bottom: "-20%",
          left: "20%",
          width: "500px",
          height: "400px",
          background: "radial-gradient(circle, rgba(29,78,216,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: "24px", height: "1.5px", background: "#1D4ED8", borderRadius: "1px" }} />
            <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.2em", color: "#1D4ED8", textTransform: "uppercase" }}>
              PLATFORM FEATURES
            </span>
            <div style={{ width: "24px", height: "1.5px", background: "#1D4ED8", borderRadius: "1px" }} />
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              color: "#0F172A",
              textTransform: "uppercase",
              margin: "0 0 0.625rem",
              letterSpacing: "-0.01em",
            }}
          >
            ทำไมต้อง Zigma Auction
          </h2>
          <p style={{ color: "#64748B", fontSize: "0.95rem", maxWidth: "420px", margin: "0 auto", lineHeight: 1.7 }}>
            เทคโนโลยีทันสมัย สำหรับตลาดช่างยานยนต์ไทย
          </p>
        </div>

        {/* Feature grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "1px",
            background: "#E2E8F0",
            borderRadius: "16px",
            overflow: "hidden",
            border: "1px solid #E2E8F0",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}
        >
          {FEATURES.map((feat) => {
            const IconComp = feat.icon
            return (
              <div
                key={feat.title}
                style={{
                  padding: "2rem",
                  background: "#FFFFFF",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#F8FAFC"
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "#FFFFFF"
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: `${feat.color}0F`,
                    border: `1px solid ${feat.color}20`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <IconComp size={18} color={feat.color} strokeWidth={1.75} />
                </div>

                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0F172A", margin: "0 0 0.5rem", lineHeight: 1.4 }}>
                  {feat.title}
                </h3>
                <p style={{ fontSize: "0.84rem", color: "#64748B", margin: 0, lineHeight: 1.7 }}>
                  {feat.desc}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
