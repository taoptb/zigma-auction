import Link from "next/link"

export default function LandingFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "2.5rem 1.5rem",
        background: "rgba(6,8,16,0.8)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
          <span className="font-display" style={{ fontSize: "1.2rem", fontWeight: 800, color: "#EDF2FF" }}>ZIGMA</span>
          <span className="font-display" style={{ fontSize: "1.2rem", fontWeight: 800, color: "#F59E0B" }}>AUCTION</span>
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          {[
            { href: "/login", label: "เข้าสู่ระบบ" },
            { href: "/register", label: "สมัครสมาชิก" },
            { href: "#how-it-works", label: "วิธีใช้งาน" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ color: "#3D4F6B", textDecoration: "none", fontSize: "0.85rem" }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Copy */}
        <p style={{ color: "#3D4F6B", fontSize: "0.78rem", margin: 0 }}>
          © 2026 Zigma Auction · Reverse Auction Platform for Thai Technicians
        </p>
      </div>
    </footer>
  )
}
