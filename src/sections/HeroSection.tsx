import { ContactButton } from '../components/ContactButton'
import { FadeIn } from '../components/FadeIn'

const NAV_LINKS = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contacto', href: '#contacto' },
]

export function HeroSection() {
  return (
    <section id="inicio" className="relative bg-[#0C0C0C]">
      {/* Fondo simple: sin WebGL / sin atrapar touch */}
      <div className="absolute inset-0">
        <img
          src="/sanacion.png"
          alt=""
          className="h-full w-full object-cover"
          decoding="async"
          fetchPriority="high"
          draggable={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-[#0C0C0C]" />
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <FadeIn delay={0} y={-20}>
          <nav className="flex justify-between gap-2 px-4 pt-5 sm:px-6 sm:pt-6 md:px-10 md:pt-8">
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

        <div className="px-3 pt-6 sm:px-4">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading max-w-full text-center text-[clamp(2.5rem,11vw,9rem)] font-black uppercase leading-[0.95] tracking-tight sm:text-left">
              <span className="block sm:inline">Marea</span>{' '}
              <span className="block sm:inline">Tattoo</span>
            </h1>
          </FadeIn>
        </div>

        <div className="mx-auto my-8 w-[120px] sm:my-auto sm:w-[200px] md:w-[260px]">
          <FadeIn delay={0.35} y={30}>
            <img
              src="/logo_transparente.png"
              alt="Marea Tattoo Studio"
              className="h-auto w-full drop-shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
              width={863}
              height={840}
              draggable={false}
            />
          </FadeIn>
        </div>

        <div className="mt-auto flex flex-col gap-4 px-4 pb-8 sm:flex-row sm:items-end sm:justify-between sm:px-6 md:px-10 md:pb-10">
          <FadeIn delay={0.4} y={20}>
            <p
              className="max-w-[240px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA]"
              style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
            >
              donde el arte sana — tatuaje terapéutico en Bogotá
            </p>
          </FadeIn>

          <FadeIn delay={0.5} y={20}>
            <ContactButton className="w-full sm:w-auto" />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
