"use client"

import { useState } from "react"
import { Store, Wrench, FileText, Zap, CheckCircle2, MapPin, BadgeDollarSign, Navigation, ArrowRight } from "lucide-react"

const TABS = [
  {
    id: "garage",
    icon: <Store size={16} />,
    label: "อู่ / ร้าน",
    sublabel: "ผู้โพสต์งาน",
    color: "#1D4ED8",
    steps: [
      {
        number: "01",
        icon: FileText,
        iconColor: "#1D4ED8",
        title: "โพสต์งานที่ต้องการ",
        desc: "ระบุประเภทงาน รายละเอียดรถ งบประมาณสูงสุด และสถานที่ — ใช้เวลาไม่ถึง 5 นาที",
      },
      {
        number: "02",
        icon: Zap,
        iconColor: "#1D4ED8",
        title: "รับ Bids แบบ Real-time",
        desc: "ช่าง freelance ในรัศมีใกล้เคียงส่ง bid มาให้คุณ ดูราคาและระยะทางของแต่ละคนแบบ live ได้เลย",
      },
      {
        number: "03",
        icon: CheckCircle2,
        iconColor: "#10B981",
        title: "เปรียบเทียบและเลือก",
        desc: "ดู bid แต่ละราย เลือกคนที่ราคาและระยะทางตรงใจ กด accept ช่างได้รับแจ้งทันทีและนำทางมาหาคุณ",
      },
    ],
  },
  {
    id: "technician",
    icon: <Wrench size={16} />,
    label: "ช่าง",
    sublabel: "ผู้รับงาน",
    color: "#10B981",
    steps: [
      {
        number: "01",
        icon: MapPin,
        iconColor: "#10B981",
        title: "เปิด GPS และดูงานใกล้เคียง",
        desc: "แผนที่แสดงงานที่อยู่ในรัศมีที่คุณกำหนด — เลือกงานที่เหมาะกับทักษะ",
      },
      {
        number: "02",
        icon: BadgeDollarSign,
        iconColor: "#10B981",
        title: "เสนอราคา (Bid)",
        desc: "Bid ราคาที่เหมาะกับงานนั้น ระบบแจ้งเตือนเมื่อมีอัพเดทและเมื่ออู่สนใจ bid ของคุณ",
      },
      {
        number: "03",
        icon: Navigation,
        iconColor: "#10B981",
        title: "ได้งาน → นำทางทันที",
        desc: "เมื่ออู่เลือก bid ของคุณ รับงานและ navigate ไปหาลูกค้าได้ทันที ไม่ต้องรอนาน",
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
        padding: "7rem 1.5rem",
        background: "#F1F5F9",
        borderTop: "1px solid #E2E8F0",
        borderBottom: "1px solid #E2E8F0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "800px",
          height: "400px",
          background: `radial-gradient(ellipse, ${active.id === "garage" ? "rgba(29,78,216,0.04)" : "rgba(16,185,129,0.04)"} 0%, transparent 70%)`,
          pointerEvents: "none",
          transition: "background 0.5s",
        }}
      />

      <div style={{ maxWidth: "1040px", margin: "0 auto", position: "relative" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: "24px", height: "1.5px", background: "#1D4ED8", borderRadius: "1px" }} />
            <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.2em", color: "#1D4ED8", textTransform: "uppercase" }}>
              HOW IT WORKS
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
              margin: "0 0 0.5rem",
              letterSpacing: "-0.01em",
            }}
          >
            วิธีใช้งาน
          </h2>
          <p style={{ color: "#64748B", fontSize: "0.95rem" }}>เริ่มต้นได้ใน 3 ขั้นตอนง่ายๆ</p>
        </div>

        {/* Role Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginBottom: "3rem" }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                padding: "0.6rem 1.4rem",
                borderRadius: "8px",
                border: `1px solid ${activeTab === tab.id ? tab.color : "#E2E8F0"}`,
                background: activeTab === tab.id
                  ? tab.id === "garage" ? "rgba(29,78,216,0.08)" : "rgba(16,185,129,0.08)"
                  : "#FFFFFF",
                color: activeTab === tab.id ? tab.color : "#64748B",
                fontWeight: 600,
                fontSize: "0.875rem",
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "var(--font-sans)",
                boxShadow: activeTab === tab.id ? "none" : "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
              <span
                style={{
                  fontSize: "0.62rem",
                  letterSpacing: "0.06em",
                  fontWeight: 400,
                  opacity: 0.6,
                  borderLeft: "1px solid currentColor",
                  paddingLeft: "7px",
                  marginLeft: "2px",
                }}
              >
                {tab.sublabel}
              </span>
            </button>
          ))}
        </div>

        {/* Steps */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
          {active.steps.map((step, i) => {
            const IconComp = step.icon
            return (
              <div
                key={step.number}
                style={{
                  position: "relative",
                  padding: "1.75rem",
                  background: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: "14px",
                  overflow: "hidden",
                  transition: "border-color 0.25s, transform 0.25s, box-shadow 0.25s",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = `${active.color}40`
                  el.style.transform = "translateY(-3px)"
                  el.style.boxShadow = `0 8px 24px rgba(0,0,0,0.08), 0 0 0 1px ${active.color}20`
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.borderColor = "#E2E8F0"
                  el.style.transform = "translateY(0)"
                  el.style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)"
                }}
              >
                {/* Subtle top accent line */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: `linear-gradient(90deg, transparent, ${step.iconColor}40, transparent)`,
                    borderRadius: "14px 14px 0 0",
                  }}
                />

                {/* Step number (background) */}
                <div
                  className="font-display"
                  style={{
                    fontSize: "3.5rem",
                    fontWeight: 800,
                    color: `${step.iconColor}0C`,
                    lineHeight: 1,
                    marginBottom: "0.75rem",
                    letterSpacing: "-0.03em",
                    position: "absolute",
                    top: "1rem",
                    right: "1.25rem",
                  }}
                >
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: `${step.iconColor}0F`,
                    border: `1px solid ${step.iconColor}22`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <IconComp size={18} color={step.iconColor} />
                </div>

                {/* Step label */}
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    fontSize: "0.62rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: step.iconColor,
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                  }}
                >
                  STEP {step.number}
                </span>

                {/* Title */}
                <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#0F172A", margin: "0 0 0.625rem", lineHeight: 1.4 }}>
                  {step.title}
                </h3>

                {/* Desc */}
                <p style={{ fontSize: "0.84rem", color: "#64748B", lineHeight: 1.75, margin: 0 }}>
                  {step.desc}
                </p>

                {/* Arrow connector */}
                {i < 2 && (
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      right: "-14px",
                      transform: "translateY(-50%)",
                      zIndex: 10,
                      color: `${step.iconColor}40`,
                    }}
                    className="hidden md:block"
                  >
                    <ArrowRight size={20} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
