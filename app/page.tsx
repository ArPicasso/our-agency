import { Navbar } from '@/components/sections/navbar'
import { Hero } from '@/components/sections/hero'
import { Services } from '@/components/sections/services'
import { Portfolio } from '@/components/sections/portfolio'
import { Process } from '@/components/sections/process'
import { Pricing } from '@/components/sections/pricing'
import { TeamAbout } from '@/components/sections/team-about'
import { Contact } from '@/components/sections/contact'
import { Footer } from '@/components/sections/footer'

// ── PAGE SECTION ORDER ────────────────────────────────────────────────────────
// Reorder, add or remove sections here
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Process />
        <Pricing />
        <TeamAbout />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
