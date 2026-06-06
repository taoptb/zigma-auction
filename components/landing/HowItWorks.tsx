"use client"

import { useState } from "react"

const TABS = [
  {
    id: "garage",
    label: "🏪 อู่ / ร้าน",
    sublabel: "ผู้โพสต์งาน",
    steps: [
      {
        number: "01",
        icon: "📋",
        title: "โพสต์งานที่ต้องการ",
        desc: "ระบุประเภทงาน รายละเอียดรถ งบประมาณสูงสุด และสถานที่ — ใช้เวลาไม่ถึง 5 นาที",
      },
      {
        number: "02",
        icon: "⚡",
        title: "รับ Bids แบบ Real-time",
        desc: "ช่าง freelance ในรัศมีใกล้เคียงจะแข่งกัน bid ราคา คุณเห็น bids เรียงจากต่ำสุดแบบ live",
      },
      {
        number: "03",
        icon: "✅",
        title: "เลือก Bid และยืนยัน",
        desc: "กด accept bid ที่ต้องการ ช่างจะได้รับแจ้งทันทีและนำทางมาหาคุณ",
      },
    ],
  },
  {
    id: "technician",
    label: "🔧 ช่าง",
    sublabel: "ผู้รับงาน",
    steps: [
      {
        number: "01",
        icon: "📍",
        title: "เปิด GPS และดูงานใกล้เคียง",
        desc: "แผนที่แสดงงานที่อยู่ในรัศมีที่คุณกำหนด — เลือกงานที่เหมาะกับทักษะ",
      },
      {
        number: "02",
        icon: "💰",
        title: "เสนอราคา (Bid)",
        desc: "Bid ราคาที่คุ้มค่า ระบบจะแจ้งเตือนถ้ามีช่างอื่น bid ต่ำกว่าคุณ",
      },
      {
        number: "03",
        icon: "🚗",
        title: "ได้งาน → นำทางทันที",
        desc: "ถ้า bid ของคุณต่ำสุดและอู่ accept — รับงาน navigate ไปหาลูกค้าได้เลย",
      },
    ],
  },
]

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState("garage")
  const active = TABS.find((t) => t.id === activeTab)!

  return (
    <section
      id="how-it-works"
      style={{
        padding: "6rem 1.5rem",
        background: "rgba(13,22,38,0.5)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: "32px", height: "2px", background: "#F59E0B" }} />
            <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.18em", color: "#F59E0B", textTransform: "uppercase" }}>
              HOW IT WORKS
            </span>
            <div style={{ width: "32px", height: "2px", background: "#F59E0B" }} />
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#EDF2FF", textTransform: "uppercase", margin: "0 0 0.5rem" }}
          >
            วิธีใช้งาน
          </h2>
          <p style={{ color: "#6B7A99", fontSize: "1rem" }}>
            เริ่มต้นได้ใน 3 ขั้นตอน
          </p>
        </div>

        {/* Role Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginBottom: "3rem" }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: "0.6rem 1.5rem",
                borderRadius: "8px",
                border: `1px solid ${activeTab === tab.id ? "#F59E0B" : "rgba(255,255,255,0.08)"}`,
                background: activeTab === tab.id ? "rgba(245,158,11,0.12)" : "transparent",
                color: activeTab === tab.id ? "#F59E0B" : "#6B7A99",
                fontWeight: 600,
                fontSize: "0.9rem",
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "var(--font-sans)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "2px",
              }}
            >
              <span>{tab.label}</span>
              <span style={{ fontSize: "0.65rem", letterSpacing: "0.08em", fontWeight: 400, opacity: 0.7 }}>
                {tab.sublabel}
              </span>
            </button>
          ))}
        </div>

        {/* Steps */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
          {active.steps.map((step, i) => (
            <div
              key={step.number}
              style={{
                position: "relative",
                padding: "1.75rem",
                background: "rgba(13,22,38,0.8)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "12px",
                overflow: "hidden",
                transition: "border-color 0.3s",
              }}
            >
              {/* Connector line */}
              {i < 2 && (
                <div
                  style={{
                    position: "absolute",
                    top: "2rem",
                    right: "-0.75rem",
                    width: "1.5rem",
                    height: "2px",
                    background: "rgba(245,158,11,0.3)",
                    zIndex: 10,
                  }}
                  className="hidden md:block"
                />
              )}

              {/* Step number */}
              <div
                className="font-display"
                style={{
                  fontSize: "3rem",
                  fontWeight: 800,
                  color: "rgba(245,158,11,0.1)",
                  lineHeight: 1,
                  marginBottom: "0.75rem",
                  letterSpacing: "-0.03em",
                }}
              >
                {step.number}
              </div>

              {/* Icon */}
              <div style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>{step.icon}</div>

              {/* Title */}
              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "#EDF2FF",
                  margin: "0 0 0.5rem",
                  lineHeight: 1.4,
                }}
              >
                {step.title}
              </h3>

              {/* Desc */}
              <p style={{ fontSize: "0.85rem", color: "#6B7A99", lineHeight: 1.7, margin: 0 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
