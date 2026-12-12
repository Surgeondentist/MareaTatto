import { Link } from 'react-router-dom'
import { ContactButton } from '../components/ContactButton'
import { FadeIn } from '../components/FadeIn'
import { FACEBOOK, INSTAGRAM, waUrl } from '../lib/whatsapp'

export function ContactSection() {
  return (
    <section id="contacto" className="px-5 pb-16 pt-10 sm:px-8 md:px-10">
      <div className="mx-auto max-w-4xl text-center">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading mb-6 font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 10vw, 120px)' }}
          >
            Contacto
          </h2>
          <p className="mx-auto mb-12 max-w-lg font-light text-[#D7E2EA]/70">
            Conversemos sobre tu idea. Una especialista te responderá para
            guiarte en el siguiente paso.
          </p>
          <ContactButton label="Escríbenos ahora" />
        </FadeIn>

        <FadeIn delay={0.15} y={20}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-6 text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/70">
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:opacity-70"
            >
              Instagram
            </a>
            <a
              href={FACEBOOK}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:opacity-70"
            >
              Facebook
            </a>
            <a
              href={waUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:opacity-70"
            >
              WhatsApp
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} y={20}>
          <ul className="mx-auto mt-14 grid max-w-3xl gap-6 text-left sm:grid-cols-3">
            {[
              {
                title: 'Reserva flexible',
                copy: 'Horarios acordados contigo y acompañamiento sin prisa.',
              },
              {
                title: 'Entorno seguro',
                copy: 'Espacio íntimo para expresarte sin juicio.',
              },
              {
                title: 'Arte personalizado',
                copy: 'Diseños únicos que honran tus símbolos y tu cuerpo.',
              },
            ].map((item) => (
              <li key={item.title}>
                <h3 className="mb-2 text-sm font-medium uppercase tracking-wider text-[#D7E2EA]">
                  {item.title}
                </h3>
                <p className="text-sm font-light text-[#D7E2EA]/60">
                  {item.copy}
                </p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>

      <footer className="mx-auto mt-20 max-w-6xl border-t border-[#D7E2EA]/10 pt-8 text-center text-sm text-[#D7E2EA]/40">
        <p>
          © {new Date().getFullYear()} Marea Tattoo Studio · Bogotá ·{' '}
          <Link to="/privacy.html" className="underline-offset-2 hover:underline">
            Privacidad
          </Link>
        </p>
      </footer>
    </section>
  )
}
