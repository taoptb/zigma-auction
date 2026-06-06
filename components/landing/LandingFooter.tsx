"use client"

import Link from "next/link"
import { MapPin, Shield, Zap } from "lucide-react"

function ZigmaLogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 2L30 16L16 30L2 16L16 2Z" fill="rgba(232,182,19,0.1)" stroke="#E8B613" strokeWidth="1.5" />
      <path d="M10.5 11H21.5L10.5 21H21.5" stroke="#E8B613" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const FOOTER_LINKS = {
  platform: [
    { href: "#how-it-works", label: "วิธีใช้งาน" },
    { href: "#categories", label: "ประเภทงาน" },
    { href: "#stats", label: "สถิติ" },
  ],
  account: [
    { href: "/login", label: "เข้าสู่ระบบ" },
    { href: "/register/garage", label: "สมัครเป็นอู่ / ร้าน" },
    { href: "/register/technician", label: "สมัครเป็นช่าง" },
  ],
}

export default function LandingFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(6,8,16,0.85)",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Main footer content */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "3.5rem 1.5rem 2.5rem",
          display: "grid",
          gridTemplateColumns: "1fr auto auto",
          gap: "3rem",
          alignItems: "start",
        }}
      >
        {/* Brand column */}
        <div>
          <Link
            href="/"
            style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", marginBottom: "1rem" }}
          >
            <ZigmaLogoMark size={22} />
            <div style={{ display: "flex", alignItems: "baseline", gap: "3px" }}>
              <span className="font-display" style={{ fontSize: "1.2rem", fontWeight: 800, color: "#EDF2FF", letterSpacing: "0.04em" }}>
                ZIGMA
              </span>
              <span className="font-display" style={{ fontSize: "1.2rem", fontWeight: 800, color: "#E8B613", letterSpacing: "0.04em" }}>
                AUCTION
              </span>
            </div>
          </Link>
          <p style={{ fontSize: "0.84rem", color: "#6B7A99", lineHeight: 1.7, maxWidth: "260px", margin: "0 0 1.5rem" }}>
            Reverse-auction marketplace สำหรับช่างยานยนต์ไทย — ใครราคาต่ำสุด ได้รับงาน
          </p>
          {/* Trust badges */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {[
              { icon: <Zap size={12} color="#E8B613" />, text: "Real-time bids" },
              { icon: <MapPin size={12} color="#10B981" />, text: "PostGIS location" },
              { icon: <Shield size={12} color="#3B82F6" />, text: "Supabase Auth" },
            ].map((badge) => (
              <span
                key={badge.text}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "0.68rem",
                  color: "#3D4F6B",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  padding: "3px 8px",
                  borderRadius: "4px",
                  letterSpacing: "0.03em",
                }}
              >
                {badge.icon}
                {badge.text}
              </span>
            ))}
          </div>
        </div>

        {/* Platform links */}
        <div>
          <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.14em", color: "#3D4F6B", textTransform: "uppercase", margin: "0 0 1rem" }}>
            แพลตฟอร์ม
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {FOOTER_LINKS.platform.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  color: "#6B7A99",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                  transition: "color 0.15s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#EDF2FF")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#6B7A99")}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Account links */}
        <div>
          <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.14em", color: "#3D4F6B", textTransform: "uppercase", margin: "0 0 1rem" }}>
            บัญชี
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {FOOTER_LINKS.account.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  color: "#6B7A99",
                  textDecoration: "none",
                  fontSize: "0.875rem",
                  transition: "color 0.15s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#EDF2FF")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#6B7A99")}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "1rem 1.5rem",
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}
      >
        <p style={{ color: "#3D4F6B", fontSize: "0.75rem", margin: 0 }}>
          © 2026 Zigma Auction · Powered by{" "}
          <span style={{ color: "#E8B613" }}>Zigma Auto Glass</span>
        </p>
        <p style={{ color: "#3D4F6B", fontSize: "0.72rem", margin: 0, letterSpacing: "0.04em" }}>
          Next.js · Supabase · Mapbox · Vercel
        </p>
      </div>
    </footer>
  )
}
