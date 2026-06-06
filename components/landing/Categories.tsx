"use client"

import { Car, Wrench, Layers, Building2, ShieldCheck, ArrowUpRight } from "lucide-react"

const CATEGORIES = [
  {
    icon: Car,
    nameTh: "ติดตั้งกระจกรถยนต์",
    nameEn: "Auto Glass Install",
    desc: "เปลี่ยนกระจกหน้า กระจกหลัง กระจกข้าง ทุกรุ่นรถ",
    color: "#3B82F6",
    bg: "rgba(59,130,246,0.07)",
    border: "rgba(59,130,246,0.14)",
    hoverBorder: "rgba(59,130,246,0.3)",
  },
  {
    icon: Wrench,
    nameTh: "ซ่อมกระจกรถยนต์",
    nameEn: "Auto Glass Repair",
    desc: "ซ่อมรอยแตก เติมน้ำยา ไม่ต้องเปลี่ยนใหม่",
    color: "#8B5CF6",
    bg: "rgba(139,92,246,0.07)",
    border: "rgba(139,92,246,0.14)",
    hoverBorder: "rgba(139,92,246,0.3)",
  },
  {
    icon: Layers,
    nameTh: "ฟิล์มกระจกรถยนต์",
    nameEn: "Car Window Film",
    desc: "ฟิล์มกรองแสง UV ลดความร้อน ทุกรุ่นรถ",
    color: "#E8B613",
    bg: "rgba(232,182,19,0.07)",
    border: "rgba(232,182,19,0.18)",
    hoverBorder: "rgba(232,182,19,0.35)",
  },
  {
    icon: Building2,
    nameTh: "ฟิล์มอาคาร",
    nameEn: "Building Film",
    desc: "ติดฟิล์มกระจกอาคาร บ้าน คอนโด ออฟฟิศ",
    color: "#10B981",
    bg: "rgba(16,185,129,0.07)",
    border: "rgba(16,185,129,0.14)",
    hoverBorder: "rgba(16,185,129,0.3)",
  },
  {
    icon: ShieldCheck,
    nameTh: "ฟิล์มกันรอย / Wrap",
    nameEn: "Wrap & PPF",
    desc: "PPF, Full Wrap, Partial Wrap ทุกสีและลาย",
    color: "#F43F5E",
    bg: "rgba(244,63,94,0.07)",
    border: "rgba(244,63,94,0.14)",
    hoverBorder: "rgba(244,63,94,0.3)",
  },
]

export default function Categories() {
  return (
    <section id="categories" style={{ padding: "7rem 1.5rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "3.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: "24px", height: "1.5px", background: "#E8B613", borderRadius: "1px" }} />
            <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.2em", color: "#E8B613", textTransform: "uppercase" }}>
              JOB CATEGORIES
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 800,
                color: "#EDF2FF",
                textTransform: "uppercase",
                margin: 0,
                letterSpacing: "-0.01em",
              }}
            >
              ประเภทงาน
            </h2>
            <p style={{ color: "#6B7A99", fontSize: "0.9rem", margin: 0 }}>
              {CATEGORIES.length} ประเภท — พร้อมรับ bid ทั้งหมด
            </p>
          </div>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
            gap: "1rem",
          }}
        >
          {CATEGORIES.map((cat) => {
            const IconComp = cat.icon
            return (
              <div
                key={cat.nameTh}
                style={{
                  padding: "1.5rem",
                  background: cat.bg,
                  border: `1px solid ${cat.border}`,
                  borderRadius: "14px",
                  cursor: "default",
                  transition: "transform 0.22s cubic-bezier(0.16,1,0.3,1), border-color 0.22s, box-shadow 0.22s",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = "translateY(-4px)"
                  el.style.borderColor = cat.hoverBorder
                  el.style.boxShadow = `0 16px 48px ${cat.bg}`
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = "translateY(0)"
                  el.style.borderColor = cat.border
                  el.style.boxShadow = "none"
                }}
              >
                {/* Corner glow */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "80px",
                    height: "80px",
                    background: `radial-gradient(circle at top right, ${cat.color}18, transparent 70%)`,
                    pointerEvents: "none",
                  }}
                />

                {/* Top accent line */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "2px",
                    background: `linear-gradient(90deg, ${cat.color}60, transparent)`,
                    borderRadius: "14px 14px 0 0",
                  }}
                />

                {/* Icon */}
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "10px",
                    background: `${cat.color}14`,
                    border: `1px solid ${cat.color}22`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <IconComp size={20} color={cat.color} strokeWidth={1.75} />
                </div>

                <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#EDF2FF", margin: "0 0 0.25rem", lineHeight: 1.4 }}>
                  {cat.nameTh}
                </h3>
                <p style={{ fontSize: "0.7rem", color: cat.color, fontWeight: 600, margin: "0 0 0.6rem", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                  {cat.nameEn}
                </p>
                <p style={{ fontSize: "0.82rem", color: "#6B7A99", margin: 0, lineHeight: 1.65 }}>
                  {cat.desc}
                </p>

                {/* Arrow hint */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "1rem",
                    right: "1rem",
                    color: `${cat.color}40`,
                  }}
                >
                  <ArrowUpRight size={16} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
