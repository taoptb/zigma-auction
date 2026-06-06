"use client"

import Link from "next/link"
import { Store, Wrench, Check, ArrowRight } from "lucide-react"

const GARAGE_FEATURES = [
  "โพสต์งานได้ทันที ไม่จำกัด",
  "ช่างมา bid ให้เองอัตโนมัติ",
  "เลือกราคาที่พอใจ",
  "ติดตามงาน real-time",
]

const TECH_FEATURES = [
  "งานใกล้ตำแหน่งของคุณ",
  "bid ราคาที่คุ้มค่า",
  "รับงานได้ทุกวัน",
  "ไม่มีค่า commission ล่วงหน้า",
]

export default function CallToAction() {
  return (
    <section
      id="register"
      style={{ padding: "7rem 1.5rem", position: "relative", overflow: "hidden" }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 0%, rgba(232,182,19,0.05) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "1rem" }}>
            <div style={{ width: "24px", height: "1.5px", background: "#E8B613", borderRadius: "1px" }} />
            <span style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.2em", color: "#E8B613", textTransform: "uppercase" }}>
              GET STARTED
            </span>
            <div style={{ width: "24px", height: "1.5px", background: "#E8B613", borderRadius: "1px" }} />
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)",
              fontWeight: 800,
              color: "#EDF2FF",
              textTransform: "uppercase",
              margin: "0 0 0.75rem",
              letterSpacing: "-0.01em",
            }}
          >
            เริ่มต้นวันนี้ — ฟรี
          </h2>
          <p style={{ color: "#6B7A99", fontSize: "1rem", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>
            ไม่มีค่าสมัคร ไม่มีค่า subscription<br />
            ระบบคิดค่าบริการเฉพาะงานที่สำเร็จเท่านั้น
          </p>
        </div>

        {/* Two-panel CTA */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
          {/* Garage Panel — Primary */}
          <div
            style={{
              padding: "2.5rem",
              background: "linear-gradient(145deg, rgba(232,182,19,0.1) 0%, rgba(232,182,19,0.04) 100%)",
              border: "1px solid rgba(232,182,19,0.22)",
              borderRadius: "16px",
              position: "relative",
              overflow: "hidden",
              transition: "border-color 0.25s, box-shadow 0.25s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = "rgba(232,182,19,0.4)"
              el.style.boxShadow = "0 20px 60px rgba(232,182,19,0.08)"
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = "rgba(232,182,19,0.22)"
              el.style.boxShadow = "none"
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
                background: "linear-gradient(90deg, transparent, #E8B613, transparent)",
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
                background: "radial-gradient(circle, rgba(232,182,19,0.12), transparent 70%)",
                pointerEvents: "none",
              }}
            />

            {/* Icon */}
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "rgba(232,182,19,0.12)",
                border: "1px solid rgba(232,182,19,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1.25rem",
              }}
            >
              <Store size={22} color="#E8B613" strokeWidth={1.75} />
            </div>

            <h3
              className="font-display"
              style={{
                fontSize: "1.75rem",
                fontWeight: 800,
                color: "#E8B613",
                textTransform: "uppercase",
                margin: "0 0 0.5rem",
                letterSpacing: "-0.01em",
              }}
            >
              สำหรับอู่ / ร้าน
            </h3>
            <p style={{ color: "#9AA8C0", fontSize: "0.9rem", lineHeight: 1.75, margin: "0 0 1.5rem" }}>
              โพสต์งานได้ไม่จำกัด รับช่างคุณภาพในราคาที่แข่งขัน
              ไม่ต้องโทรหาช่างทีละคนอีกต่อไป
            </p>

            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {GARAGE_FEATURES.map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", color: "#9AA8C0" }}>
                  <Check size={14} color="#E8B613" strokeWidth={2.5} style={{ flexShrink: 0 }} />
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
                background: "#E8B613",
                color: "#0A0F1E",
                fontWeight: 700,
                fontSize: "0.95rem",
                padding: "0.875rem 2rem",
                borderRadius: "8px",
                textDecoration: "none",
                boxShadow: "0 4px 20px rgba(232,182,19,0.3)",
                letterSpacing: "0.01em",
                cursor: "pointer",
                transition: "background 0.15s, box-shadow 0.15s, transform 0.1s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "#F0C020"
                el.style.boxShadow = "0 8px 32px rgba(232,182,19,0.45)"
                el.style.transform = "translateY(-1px)"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "#E8B613"
                el.style.boxShadow = "0 4px 20px rgba(232,182,19,0.3)"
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
              background: "rgba(13,22,38,0.7)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "16px",
              position: "relative",
              overflow: "hidden",
              transition: "border-color 0.25s, box-shadow 0.25s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = "rgba(16,185,129,0.25)"
              el.style.boxShadow = "0 20px 60px rgba(16,185,129,0.05)"
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = "rgba(255,255,255,0.08)"
              el.style.boxShadow = "none"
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
                background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.6), transparent)",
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
                background: "radial-gradient(circle, rgba(16,185,129,0.08), transparent 70%)",
                pointerEvents: "none",
              }}
            />

            {/* Icon */}
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.2)",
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
                color: "#EDF2FF",
                textTransform: "uppercase",
                margin: "0 0 0.5rem",
                letterSpacing: "-0.01em",
              }}
            >
              สำหรับช่าง
            </h3>
            <p style={{ color: "#9AA8C0", fontSize: "0.9rem", lineHeight: 1.75, margin: "0 0 1.5rem" }}>
              หางานในพื้นที่ใกล้บ้าน ไม่ต้องรอลูกค้าโทรมา
              แข่งราคาและเพิ่มรายได้ทุกวัน
            </p>

            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {TECH_FEATURES.map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.875rem", color: "#9AA8C0" }}>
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
                background: "rgba(255,255,255,0.07)",
                color: "#EDF2FF",
                fontWeight: 600,
                fontSize: "0.95rem",
                padding: "0.875rem 2rem",
                borderRadius: "8px",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.14)",
                letterSpacing: "0.01em",
                cursor: "pointer",
                transition: "background 0.15s, border-color 0.15s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "rgba(16,185,129,0.1)"
                el.style.borderColor = "rgba(16,185,129,0.3)"
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement
                el.style.background = "rgba(255,255,255,0.07)"
                el.style.borderColor = "rgba(255,255,255,0.14)"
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
