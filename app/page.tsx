import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { MenuHighlights } from "@/components/menu-highlights"
import { Gallery } from "@/components/gallery"
import { Reservations } from "@/components/reservations"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <MenuHighlights />
      <Gallery />
      <Reservations />
      <Footer />
    </main>
  )
}
