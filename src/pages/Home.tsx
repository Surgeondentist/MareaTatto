import { AboutSection } from '../sections/AboutSection'
import { ContactSection } from '../sections/ContactSection'
import { ElixirSection } from '../sections/ElixirSection'
import { HeroSection } from '../sections/HeroSection'
import { MarqueeSection } from '../sections/MarqueeSection'
import { ProjectsSection } from '../sections/ProjectsSection'
import { ServicesSection } from '../sections/ServicesSection'
import { VisitSection } from '../sections/VisitSection'
import { VoicesSection } from '../sections/VoicesSection'

export function Home() {
  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-black"
      >
        Saltar al contenido
      </a>
      <HeroSection />
      <MarqueeSection />
      <ElixirSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <VoicesSection />
      <VisitSection />
      <ContactSection />
    </>
  )
}
