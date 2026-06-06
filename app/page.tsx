import Navbar from "@/components/landing/Navbar"
import Hero from "@/components/landing/Hero"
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
      <HowItWorks />
      <Categories />
      <Stats />
      <CallToAction />
      <LandingFooter />
    </main>
  )
}
