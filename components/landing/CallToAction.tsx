import Link from "next/link"

export default function CallToAction() {
  return (
    <section
      id="register"
      style={{ padding: "6rem 1.5rem", position: "relative", overflow: "hidden" }}
    >
      {/* Background glow */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.06) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        {/* Top header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: "32px", height: "2px", background: "#F59E0B" }} />
            <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.18em", color: "#F59E0B", textTransform: "uppercase" }}>
              GET STARTED
            </span>
            <div style={{ width: "32px", height: "2px", background: "#F59E0B" }} />
          </div>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)", fontWeight: 800, color: "#EDF2FF", textTransform: "uppercase", margin: "0 0 0.75rem" }}
          >
            เริ่มต้นวันนี้ — ฟรี
          </h2>
          <p style={{ color: "#6B7A99", fontSize: "1rem", maxWidth: "500px", margin: "0 auto" }}>
            ไม่มีค่าสมัคร ไม่มีค่า subscription<br />
            ระบบคิดค่าบริการเฉพาะงานที่สำเร็จเท่านั้น
          </p>
        </div>

        {/* Two panel CTA */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
          {/* Garage Panel */}
          <div
            style={{
              padding: "2.5rem",
              background: "linear-gradient(135deg, rgba(245,158,11,0.12) 0%, rgba(245,158,11,0.04) 100%)",
              border: "1px solid rgba(245,158,11,0.25)",
              borderRadius: "16px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Decorative */}
            <div style={{
              position: "absolute",
              top: "-30px",
              right: "-30px",
              width: "120px",
              height: "120px",
              background: "radial-gradient(circle, rgba(245,158,11,0.15), transparent 70%)",
            }} />

            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🏪</div>
            <h3
              className="font-display"
              style={{ fontSize: "1.75rem", fontWeight: 800, color: "#F59E0B", textTransform: "uppercase", margin: "0 0 0.5rem", letterSpacing: "-0.01em" }}
            >
              สำหรับอู่ / ร้าน
            </h3>
            <p style={{ color: "#9AA8C0", fontSize: "0.9rem", lineHeight: 1.7, margin: "0 0 1.5rem" }}>
              โพสต์งานได้ไม่จำกัด รับช่างคุณภาพในราคาที่แข่งขัน
              ไม่ต้องโทรหาช่างทีละคนอีกต่อไป
            </p>

            {/* Feature list */}
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {["โพสต์งานได้ทันที", "ช่างมา bid ให้เอง", "เลือกราคาที่พอใจ", "ติดตามงาน real-time"].map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", color: "#9AA8C0" }}>
                  <span style={{ color: "#F59E0B", fontSize: "0.75rem" }}>◆</span>
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/register/garage"
              style={{
                display: "inline-block",
                background: "#F59E0B",
                color: "#0A0F1E",
                fontWeight: 700,
                fontSize: "0.95rem",
                padding: "0.85rem 2rem",
                borderRadius: "8px",
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(245,158,11,0.3)",
                letterSpacing: "0.01em",
              }}
            >
              สมัครเป็นอู่ / ร้าน →
            </Link>
          </div>

          {/* Technician Panel */}
          <div
            style={{
              padding: "2.5rem",
              background: "rgba(13,22,38,0.8)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "16px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{
              position: "absolute",
              top: "-30px",
              right: "-30px",
              width: "120px",
              height: "120px",
              background: "radial-gradient(circle, rgba(16,185,129,0.1), transparent 70%)",
            }} />

            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🔧</div>
            <h3
              className="font-display"
              style={{ fontSize: "1.75rem", fontWeight: 800, color: "#EDF2FF", textTransform: "uppercase", margin: "0 0 0.5rem", letterSpacing: "-0.01em" }}
            >
              สำหรับช่าง
            </h3>
            <p style={{ color: "#9AA8C0", fontSize: "0.9rem", lineHeight: 1.7, margin: "0 0 1.5rem" }}>
              หางานในพื้นที่ใกล้บ้าน ไม่ต้องรอลูกค้าโทรมา
              แข่งราคาและเพิ่มรายได้ทุกวัน
            </p>

            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {["งานใกล้ตำแหน่งของคุณ", "bid ราคาที่คุ้มค่า", "รับงานได้ทุกวัน", "ไม่มีค่า commission ล่วงหน้า"].map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", color: "#9AA8C0" }}>
                  <span style={{ color: "#10B981", fontSize: "0.75rem" }}>◆</span>
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/register/technician"
              style={{
                display: "inline-block",
                background: "rgba(255,255,255,0.08)",
                color: "#EDF2FF",
                fontWeight: 600,
                fontSize: "0.95rem",
                padding: "0.85rem 2rem",
                borderRadius: "8px",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.15)",
                letterSpacing: "0.01em",
              }}
            >
              สมัครเป็นช่าง →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
