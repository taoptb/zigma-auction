"use client"

const CATEGORIES = [
  {
    emoji: "🚗",
    nameTh: "ติดตั้งกระจกรถยนต์",
    nameEn: "Auto Glass Install",
    desc: "เปลี่ยนกระจกหน้า กระจกหลัง กระจกข้าง",
    color: "#3B82F6",
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.15)",
  },
  {
    emoji: "🔧",
    nameTh: "ซ่อมกระจกรถยนต์",
    nameEn: "Auto Glass Repair",
    desc: "ซ่อมรอยแตก เติมน้ำยา ไม่ต้องเปลี่ยนใหม่",
    color: "#8B5CF6",
    bg: "rgba(139,92,246,0.08)",
    border: "rgba(139,92,246,0.15)",
  },
  {
    emoji: "🪟",
    nameTh: "ฟิล์มกระจกรถยนต์",
    nameEn: "Car Window Film",
    desc: "ฟิล์มกรองแสง UV ลดความร้อน ทุกรุ่นรถ",
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.2)",
  },
  {
    emoji: "🏢",
    nameTh: "ฟิล์มอาคาร",
    nameEn: "Building Film",
    desc: "ติดฟิล์มกระจกอาคาร บ้าน คอนโด ออฟฟิศ",
    color: "#10B981",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.15)",
  },
  {
    emoji: "🛡️",
    nameTh: "ฟิล์มกันรอย / Wrap",
    nameEn: "Wrap & PPF",
    desc: "PPF, Full Wrap, Partial Wrap ทุกสีและลาย",
    color: "#EF4444",
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.15)",
  },
]

export default function Categories() {
  return (
    <section
      id="categories"
      style={{ padding: "6rem 1.5rem" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "3rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: "32px", height: "2px", background: "#F59E0B" }} />
            <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.18em", color: "#F59E0B", textTransform: "uppercase" }}>
              JOB CATEGORIES
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <h2
              className="font-display"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#EDF2FF", textTransform: "uppercase", margin: 0 }}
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
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "1rem",
          }}
        >
          {CATEGORIES.map((cat) => (
            <div
              key={cat.nameTh}
              style={{
                padding: "1.5rem",
                background: cat.bg,
                border: `1px solid ${cat.border}`,
                borderRadius: "12px",
                cursor: "default",
                transition: "transform 0.2s, box-shadow 0.2s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = "translateY(-4px)"
                el.style.boxShadow = `0 12px 40px ${cat.bg}`
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = "translateY(0)"
                el.style.boxShadow = "none"
              }}
            >
              {/* Decorative corner */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "60px",
                  height: "60px",
                  background: `radial-gradient(circle at top right, ${cat.color}20, transparent 70%)`,
                }}
              />

              <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{cat.emoji}</div>
              <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#EDF2FF", margin: "0 0 0.25rem", lineHeight: 1.4 }}>
                {cat.nameTh}
              </h3>
              <p style={{ fontSize: "0.72rem", color: cat.color, fontWeight: 500, margin: "0 0 0.5rem", letterSpacing: "0.04em" }}>
                {cat.nameEn}
              </p>
              <p style={{ fontSize: "0.8rem", color: "#6B7A99", margin: 0, lineHeight: 1.6 }}>
                {cat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
