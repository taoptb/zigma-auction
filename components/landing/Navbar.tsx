"use client"

import Link from "next/link"

export default function Navbar() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(12px)",
        background: "rgba(6,12,26,0.85)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "baseline", gap: "4px", textDecoration: "none" }}>
          <span
            className="font-display"
            style={{ fontSize: "1.6rem", fontWeight: 800, color: "#EDF2FF", letterSpacing: "0.02em" }}
          >
            ZIGMA
          </span>
          <span
            className="font-display"
            style={{ fontSize: "1.6rem", fontWeight: 800, color: "#F59E0B", letterSpacing: "0.02em" }}
          >
            AUCTION
          </span>
          <span
            style={{
              marginLeft: "8px",
              fontSize: "0.6rem",
              fontWeight: 500,
              color: "#6B7A99",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              alignSelf: "center",
              paddingBottom: "2px",
            }}
          >
            BETA
          </span>
        </Link>

        {/* Desktop Nav */}
        <div
          style={{ display: "flex", alignItems: "center", gap: "2rem" }}
          className="hidden md:flex"
        >
          {[
            { href: "#how-it-works", label: "วิธีใช้งาน" },
            { href: "#categories", label: "ประเภทงาน" },
            { href: "#stats", label: "สถิติ" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                color: "#6B7A99",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#EDF2FF")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#6B7A99")}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <Link
            href="/login"
            style={{
              color: "#9AA8C0",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: 500,
              padding: "0.5rem 1rem",
              transition: "color 0.2s",
            }}
          >
            เข้าสู่ระบบ
          </Link>
          <Link
            href="/register"
            style={{
              background: "#F59E0B",
              color: "#0A0F1E",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: 700,
              padding: "0.5rem 1.25rem",
              borderRadius: "6px",
              letterSpacing: "0.01em",
              transition: "background 0.2s, transform 0.1s",
            }}
          >
            เริ่มต้นใช้งาน
          </Link>
        </div>
      </div>
    </nav>
  )
}
