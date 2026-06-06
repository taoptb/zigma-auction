"use client"

import Link from "next/link"
import { Store, Wrench, Check, ArrowRight } from "lucide-react"

const GARAGE_FEATURES = [
  "โพสต์งานได้ทันที ไม่จำกัด",
  "ช่างในพื้นที่ bid มาให้เองอัตโนมัติ",
  "เลือก bid ที่ถูกใจเอง",
  "ติดตามงาน real-time",
]

const TECH_FEATURES = [
  "งานใกล้ตำแหน่งของคุณ",
  "เสนอราคาตามความถนัด",
  "รับงานได้ทุกวัน",
  "ไม่มีค่า commission ล่วงหน้า",
]

export default function CallToAction() {
  return (
    <section
      id="register"
      style={{ padding: "7rem 1.5rem", position: "relative", overflow: "hidden", background: "#F8FAFC", borderTop: "1px solid #E2E8F0" }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 0%, rgba(29,78,216,0.05) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: "24px", height: "1.5px", background: "#1D4ED8", borderRadius: "1px" }} />
            <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.2em", color: "#1D4ED8", textTransform: "uppercase" }}>
              GET STARTED
            </span>
            <div style={{ width: "24px", height: "1.5px", background: "#1D4ED8", borderRadius: "1px" }} />
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)",
              fontWeight: 800,
              color: "#0F172A",
              textTransform: "uppercase",
              margin: "0 0 0.75rem",
              letterSpacing: "-0.01em",
            }}
          >
            เริ่มต้นวันนี้ — ฟรี
          </h2>
          <p style={{ color: "#64748B", fontSize: "1rem", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>
            ไม่มีค่าสมัคร ไม่มีค่า subscription<br />
            ระบบคิดค่าบริการเฉพาะงานที่สำเร็จเท่านั้น
          </p>
        </div>

        {/* Two-panel CTA */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
          {/* Garage Panel — Primary (blue) */}
          <div
            style={{
              padding: "2.5rem",
              background: "linear-gradient(145deg, rgba(29,78,216,0.08) 0%, rgba(29,78,216,0.03) 100%)",
              border: "1px solid rgba(29,78,216,0.2)",
              borderRadius: "16px",
              position: "relative",
              overflow: "hidden",
              transition: "border-color 0.25s, box-shadow 0.25s",
              boxShadow: "0 2px 8px rgba(29,78,216,0.06)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = "rgba(29,78,216,0.35)"
              el.style.boxShadow = "0 16px 48px rgba(29,78,216,0.1)"
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = "rgba(29,78,216,0.2)"
              el.style.boxShadow = "0 2px 8px rgba(29,78,216,0.06)"
            }}
          >
            {/* Top line */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "2px",
                background: "linear-gradient(90deg, transparent, #1D4ED8, transparent)",
                borderRadius: "16px 16px 0 0",
              }}
            />
            {/* Corner glow */}
            <div
              style={{
                position: "absolute",
                top: "-40px",
                right: "-40px",
                width: "160px",
                height: "160px",
                background: "radial-gradient(circle, rgba(29,78,216,0.1), transparent 70%)",
                pointerEvents: "none",
              }}
            />

            {/* Icon */}
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "rgba(29,78,216,0.1)",
                border: "1px solid rgba(29,78,216,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1.25rem",
              }}
            >
              <Store size={22} color="#1D4ED8" strokeWidth={1.75} />
            </div>

            <h3
              className="font-display"
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                color: "#1D4ED8",
                textTransform: "uppercase",
                margin: "0 0 0.5rem",
                letterSpacing: "-0.01em",
              }}
            >
              สำหรับอู่ / ร้าน
            </h3>
            <p style={{ color: "#475569", fontSize: "0.9rem", lineHeight: 1.75, margin: "0 0 1.5rem" }}>
              โพสต์งานไว้ ช่างในพื้นที่ส่งราคามาให้เอง
              เปรียบเทียบแล้วเลือกคนที่ตรงใจ ไม่ต้องโทรหาช่างทีละคนอีกต่อไป
            </p>

            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {GARAGE_FEATURES.map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", color: "#475569" }}>
                  <Check size={14} color="#1D4ED8" strokeWidth={2.5} style={{ flexShrink: 0 }} />
                  {f}
                </li>
              ))}
            </ul>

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
                padding: "0.875rem 2rem",
                borderRadius: "8px",
                textDecoration: "none",
                boxShadow: "0 4px 16px rgba(29,78,216,0.3)",
                letterSpacing: "0.01em",
                cursor: "pointer",
                transition: "background 0.15s, box-shadow 0.15s, transform 0.1s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "#1E40AF"
                el.style.boxShadow = "0 8px 24px rgba(29,78,216,0.4)"
                el.style.transform = "translateY(-1px)"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "#1D4ED8"
                el.style.boxShadow = "0 4px 16px rgba(29,78,216,0.3)"
                el.style.transform = "translateY(0)"
              }}
            >
              สมัครเป็นอู่ / ร้าน
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Technician Panel */}
          <div
            style={{
              padding: "2.5rem",
              background: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "16px",
              position: "relative",
              overflow: "hidden",
              transition: "border-color 0.25s, box-shadow 0.25s",
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = "rgba(16,185,129,0.3)"
              el.style.boxShadow = "0 16px 48px rgba(16,185,129,0.06)"
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = "#E2E8F0"
              el.style.boxShadow = "0 1px 4px rgba(0,0,0,0.04)"
            }}
          >
            {/* Top line */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "2px",
                background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.5), transparent)",
                borderRadius: "16px 16px 0 0",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "-40px",
                right: "-40px",
                width: "160px",
                height: "160px",
                background: "radial-gradient(circle, rgba(16,185,129,0.06), transparent 70%)",
                pointerEvents: "none",
              }}
            />

            {/* Icon */}
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "rgba(16,185,129,0.08)",
                border: "1px solid rgba(16,185,129,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1.25rem",
              }}
            >
              <Wrench size={22} color="#10B981" strokeWidth={1.75} />
            </div>

            <h3
              className="font-display"
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                color: "#0F172A",
                textTransform: "uppercase",
                margin: "0 0 0.5rem",
                letterSpacing: "-0.01em",
              }}
            >
              สำหรับช่าง
            </h3>
            <p style={{ color: "#475569", fontSize: "0.9rem", lineHeight: 1.75, margin: "0 0 1.5rem" }}>
              หางานในพื้นที่ใกล้บ้าน ไม่ต้องรอให้ลูกค้าโทรมาหา
              เสนอราคาตามความถนัด เพิ่มรายได้ทุกวัน
            </p>

            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {TECH_FEATURES.map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", color: "#475569" }}>
                  <Check size={14} color="#10B981" strokeWidth={2.5} style={{ flexShrink: 0 }} />
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/register/technician"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#F1F5F9",
                color: "#0F172A",
                fontWeight: 600,
                fontSize: "0.95rem",
                padding: "0.875rem 2rem",
                borderRadius: "8px",
                textDecoration: "none",
                border: "1px solid #E2E8F0",
                letterSpacing: "0.01em",
                cursor: "pointer",
                transition: "background 0.15s, border-color 0.15s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "rgba(16,185,129,0.08)"
                el.style.borderColor = "rgba(16,185,129,0.3)"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "#F1F5F9"
                el.style.borderColor = "#E2E8F0"
              }}
            >
              สมัครเป็นช่าง
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
