import type { Metadata } from "next"
import { Barlow_Condensed, Noto_Sans_Thai, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
})

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-sans",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Zigma Auction — ระบบ Bidding งานช่างยานยนต์",
  description:
    "Reverse-auction marketplace ช่างยานยนต์ไทย อู่โพสต์งาน ช่าง bid ราคา — ใครต่ำสุดได้งาน",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="th"
      className={`${barlowCondensed.variable} ${notoSansThai.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" style={{ background: "#FFFFFF", color: "#0F172A", fontFamily: "var(--font-sans)" }}>
        {children}
      </body>
    </html>
  )
}
