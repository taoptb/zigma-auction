"use client"

import { Zap, MapPin, Shield, TrendingDown, Bell, Clock } from "lucide-react"

const FEATURES = [
  {
    icon: TrendingDown,
    color: "#1D4ED8",
    title: "Smart Bidding",
    desc: "ช่างส่ง bid มาแข่งกันเอง — คุณเปรียบเทียบราคาและเลือก bid ที่ตรงใจ ไม่ต้องต่อรองเอง",
  },
  {
    icon: Zap,
    color: "#10B981",
    title: "Real-time Bids",
    desc: "ดู bids อัพเดทแบบ live ผ่าน Supabase Realtime — เห็นทันทีไม่ต้อง refresh",
  },
  {
    icon: MapPin,
    color: "#3B82F6",
    title: "ช่างใกล้คุณก่อน",
    desc: "คำนวณระยะทางจาก GPS จริง ช่างในพื้นที่ของคุณเห็นงานและ bid มาให้ก่อน",
  },
  {
    icon: Bell,
    color: "#8B5CF6",
    title: "แจ้งเตือนทันที",
    desc: "รับแจ้งเตือนเมื่อมี bid ใหม่เข้า หรือเมื่ออู่ตอบรับงานของคุณ — ไม่พลาดทุกความเคลื่อนไหว",
  },
  {
    icon: Shield,
    color: "#F43F5E",
    title: "ปลอดภัย 100%",
    desc: "ข้อมูลทุก transaction ปลอดภัยด้วย Supabase Auth และ RLS Policy ระดับ row-level",
  },
  {
    icon: Clock,
    color: "#1D4ED8",
    title: "ระบบอัตโนมัติ",
    desc: "เปิด-ปิด bid ตาม deadline อัตโนมัติ ไม่ต้องคอยดูแล ระบบจัดการให้ทุก 5 นาที",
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
          <p style={{ color: "#64748B", fontSize: "0.95rem", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>
            เชื่อมต่ออู่กับช่างยานยนต์ไทยได้ง่ายขึ้น ด้วยเทคโนโลยีที่ออกแบบมาสำหรับตลาดไทยโดยเฉพาะ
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
