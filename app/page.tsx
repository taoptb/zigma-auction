import Navbar from "@/components/landing/Navbar"
import Hero from "@/components/landing/Hero"
import Features from "@/components/landing/Features"
import HowItWorks from "@/components/landing/HowItWorks"
import Categories from "@/components/landing/Categories"
import Stats from "@/components/landing/Stats"
import CallToAction from "@/components/landing/CallToAction"
import LandingFooter from "@/components/landing/LandingFooter"

export default function Home() {
  return (
    <main style={{ background: "#060C1A", color: "#EDF2FF" }}>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Categories />
      <CallToAction />
      <LandingFooter />
    </main>
  )
}
