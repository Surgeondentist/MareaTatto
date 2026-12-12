import { ContactButton } from '../components/ContactButton'
import { FadeIn } from '../components/FadeIn'
import { Magnet } from '../components/Magnet'
import { TornPaperCanvas } from '../components/TornPaperCanvas'

const NAV_LINKS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
]

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col overflow-x-hidden bg-[#0C0C0C]"
    >
      <TornPaperCanvas
        paperSrc="/hero-slide-2.png"
        underSrc="/sanacion.png"
        paperAspect={16 / 9}
        underAspect={4 / 5}
        hint="Mueve para rasgar"
      />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/45 via-black/15 to-black/65" />

      <div className="pointer-events-none relative z-10 flex min-h-[100svh] flex-col">
        <FadeIn delay={0} y={-20}>
          <nav className="pointer-events-auto flex justify-between gap-2 px-4 pt-5 sm:px-6 sm:pt-6 md:px-10 md:pt-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[0.7rem] font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-sm md:text-lg lg:text-[1.4rem]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </FadeIn>

        <div className="overflow-hidden px-2">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading mt-4 w-full text-center text-[13vw] font-black uppercase leading-[0.92] tracking-tight sm:mt-4 sm:whitespace-nowrap sm:text-left sm:text-[13vw] md:-mt-5 md:text-[14vw] lg:text-[15vw]">
              <span className="block sm:inline">Marea</span>{' '}
              <span className="block sm:inline">Tattoo</span>
            </h1>
          </FadeIn>
        </div>

        <div className="pointer-events-none absolute left-1/2 top-[42%] z-10 w-[140px] -translate-x-1/2 -translate-y-1/2 sm:bottom-[16%] sm:top-auto sm:w-[220px] sm:translate-y-0 md:w-[280px] lg:w-[320px]">
          <FadeIn delay={0.6} y={30}>
            <Magnet
              padding={80}
              strength={3.5}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
            >
              <img
                src="/logo_transparente.png"
                alt="Marea Tattoo Studio"
                className="h-auto w-full select-none drop-shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
                draggable={false}
                width={863}
                height={840}
              />
            </Magnet>
          </FadeIn>
        </div>

        <div className="pointer-events-none mt-auto flex flex-col items-stretch gap-4 px-4 pb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:px-6 sm:pb-8 md:px-10 md:pb-10">
          <FadeIn delay={0.35} y={20}>
            <p
              className="max-w-[220px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[240px] md:max-w-[300px]"
              style={{
                fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)',
                textShadow: '0 1px 12px rgba(0,0,0,0.45)',
              }}
            >
              donde el arte sana — tatuaje terapéutico en Bogotá
            </p>
          </FadeIn>

          <FadeIn delay={0.5} y={20} className="pointer-events-auto w-full sm:w-auto">
            <ContactButton className="w-full sm:w-auto" />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
