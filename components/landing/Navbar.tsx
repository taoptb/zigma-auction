"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const NAV_LINKS = [
  { href: "#how-it-works", label: "วิธีใช้งาน" },
  { href: "#categories", label: "ประเภทงาน" },
  { href: "#stats", label: "สถิติ" },
]

function ZigmaLogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Outer diamond */}
      <path d="M16 2L30 16L16 30L2 16L16 2Z" fill="rgba(232,182,19,0.12)" stroke="#E8B613" strokeWidth="1.5"/>
      {/* Z letterform */}
      <path d="M10.5 11H21.5L10.5 21H21.5" stroke="#E8B613" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        background: "rgba(6,12,26,0.88)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}
          aria-label="Zigma Auction — หน้าแรก"
        >
          <ZigmaLogoMark size={28} />
          <div style={{ display: "flex", alignItems: "baseline", gap: "3px" }}>
            <span
              className="font-display"
              style={{ fontSize: "1.5rem", fontWeight: 800, color: "#EDF2FF", letterSpacing: "0.04em", lineHeight: 1 }}
            >
              ZIGMA
            </span>
            <span
              className="font-display"
              style={{ fontSize: "1.5rem", fontWeight: 800, color: "#E8B613", letterSpacing: "0.04em", lineHeight: 1 }}
            >
              AUCTION
            </span>
          </div>
          <span
            style={{
              fontSize: "0.55rem",
              fontWeight: 600,
              color: "#3D4F6B",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: "2px 5px",
              borderRadius: "3px",
              alignSelf: "center",
              marginTop: "2px",
            }}
          >
            BETA
          </span>
        </Link>

        {/* Desktop nav */}
        <div
          style={{ display: "flex", alignItems: "center", gap: "2rem" }}
          className="hidden md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                color: "#6B7A99",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: 500,
                transition: "color 0.15s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#EDF2FF")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#6B7A99")}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop auth buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }} className="hidden md:flex">
          <Link
            href="/login"
            style={{
              color: "#9AA8C0",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: 500,
              padding: "0.5rem 1rem",
              borderRadius: "6px",
              transition: "color 0.15s, background 0.15s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.color = "#EDF2FF"
              el.style.background = "rgba(255,255,255,0.05)"
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.color = "#9AA8C0"
              el.style.background = "transparent"
            }}
          >
            เข้าสู่ระบบ
          </Link>
          <Link
            href="/register"
            style={{
              background: "#E8B613",
              color: "#0A0F1E",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: 700,
              padding: "0.5rem 1.25rem",
              borderRadius: "6px",
              letterSpacing: "0.01em",
              boxShadow: "0 2px 12px rgba(232,182,19,0.3)",
              transition: "background 0.15s, box-shadow 0.15s, transform 0.1s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = "#F0C020"
              el.style.boxShadow = "0 4px 20px rgba(232,182,19,0.45)"
              el.style.transform = "translateY(-1px)"
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement
              el.style.background = "#E8B613"
              el.style.boxShadow = "0 2px 12px rgba(232,182,19,0.3)"
              el.style.transform = "translateY(0)"
            }}
          >
            เริ่มต้นใช้งาน
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden"
          aria-label={mobileOpen ? "ปิดเมนู" : "เปิดเมนู"}
          style={{
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "8px",
            padding: "0.5rem",
            cursor: "pointer",
            color: "#9AA8C0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(6,12,26,0.97)",
            padding: "1rem 1.5rem 1.5rem",
            backdropFilter: "blur(16px)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", marginBottom: "1.25rem" }}>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  color: "#9AA8C0",
                  textDecoration: "none",
                  fontSize: "1rem",
                  fontWeight: 500,
                  padding: "0.625rem 0.75rem",
                  borderRadius: "8px",
                  transition: "color 0.15s, background 0.15s",
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <Link
              href="/login"
              style={{
                color: "#EDF2FF",
                textDecoration: "none",
                fontSize: "0.95rem",
                fontWeight: 500,
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.1)",
                textAlign: "center",
              }}
            >
              เข้าสู่ระบบ
            </Link>
            <Link
              href="/register"
              style={{
                background: "#E8B613",
                color: "#0A0F1E",
                textDecoration: "none",
                fontSize: "0.95rem",
                fontWeight: 700,
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                textAlign: "center",
              }}
            >
              เริ่มต้นใช้งาน — ฟรี
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
