import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { ContactButton } from '../components/ContactButton'
import { FadeIn } from '../components/FadeIn'

export type BenefitContent = {
  tag: string
  title: string
  intro: string
  sections: { title: string; body: string[] }[]
  image: string
}

export function BenefitPage({ content }: { content: BenefitContent }) {
  return (
    <div className="min-h-screen bg-[#0C0C0C] font-kanit text-[#D7E2EA]">
      <div className="px-5 pt-8 sm:px-8 md:px-10">
        <Link
          to="/#servicios"
          className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-[#D7E2EA]/70 transition hover:opacity-70"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver
        </Link>
      </div>

      <header
        className="relative mt-6 flex min-h-[60vh] items-end overflow-hidden px-5 pb-16 pt-24 sm:px-8 md:px-10"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(12,12,12,0.35) 0%, #0C0C0C 100%), url(${content.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <FadeIn delay={0.1} y={40}>
          <div className="max-w-3xl">
            <img
              src="/logo_transparente.png"
              alt="Marea Tattoo Studio"
              className="mb-6 w-20 sm:w-24"
            />
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/70">
              {content.tag}
            </p>
            <h1
              className="hero-heading mb-4 font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2rem, 7vw, 5rem)' }}
            >
              {content.title}
            </h1>
            <p className="mb-8 max-w-xl font-light leading-relaxed text-[#D7E2EA]/80">
              {content.intro}
            </p>
            <ContactButton label="Reserva tu cita" />
          </div>
        </FadeIn>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:px-10">
        {content.sections.map((section, i) => (
          <FadeIn key={section.title} delay={i * 0.1} y={30}>
            <article className="mb-12 border-b border-[#D7E2EA]/15 pb-12 last:border-0">
              <h2 className="mb-4 text-xl font-medium uppercase tracking-wide md:text-2xl">
                {section.title}
              </h2>
              {section.body.map((p) => (
                <p
                  key={p.slice(0, 40)}
                  className="mb-4 font-light leading-relaxed text-[#D7E2EA]/70"
                >
                  {p}
                </p>
              ))}
            </article>
          </FadeIn>
        ))}

        <div className="pb-20 text-center">
          <ContactButton label="Agenda por WhatsApp" />
        </div>
      </main>
    </div>
  )
}
