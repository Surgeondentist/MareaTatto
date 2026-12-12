import { Link } from 'react-router-dom'
import { FadeIn } from '../components/FadeIn'

const SERVICES = [
  {
    number: '01',
    name: 'Diseño que nace de ti',
    description:
      'Co-creamos tu tatuaje a partir de sesiones de escucha donde exploramos símbolos, emociones y lo que quieres resignificar.',
    to: '/beneficio-expresion.html',
  },
  {
    number: '02',
    name: 'Acompañamiento terapéutico',
    description:
      'Especialistas en psicología clínica te guían para que el proceso sea seguro, respetuoso de tu historia y alineado con tu bienestar.',
    to: '/beneficio-psicologico.html',
  },
  {
    number: '03',
    name: 'Ritual transformador',
    description:
      'Vivirás un ritual íntimo y simbólico para abrazar tu nueva piel con orgullo, mientras cerramos con herramientas de integración.',
    to: '/beneficio-sanacion.html',
  },
  {
    number: '04',
    name: 'Exploración emocional',
    description:
      'Agendamos una llamada para conocer tu historia y definir objetivos. Esta conversación es el punto de partida para construir confianza.',
  },
  {
    number: '05',
    name: 'Diseño co-creado & ritual',
    description:
      'Proponemos bocetos personalizados, afinamos cada detalle y el día del tatuaje cuidamos cada emoción, con guía de autocuidado y seguimiento.',
  },
]

export function ServicesSection() {
  return (
    <section
      id="servicios"
      className="rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <h2
        className="mb-16 text-center font-black uppercase text-[#0C0C0C] sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Servicios
      </h2>

      <div className="mx-auto w-full max-w-5xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-col gap-4 border-b py-8 sm:flex-row sm:items-start sm:gap-8 sm:py-10 md:gap-12 md:py-12"
              style={{ borderColor: 'rgba(12, 12, 12, 0.15)' }}
            >
              <span
                className="shrink-0 font-black leading-none text-[#0C0C0C]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>
              <div className="flex flex-col gap-3 pt-2 sm:pt-4 md:pt-6">
                <h3
                  className="font-medium uppercase text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
                {service.to ? (
                  <Link
                    to={service.to}
                    className="mt-1 text-sm font-medium uppercase tracking-wider text-[#0C0C0C] underline-offset-4 hover:underline"
                  >
                    Conocer más
                  </Link>
                ) : null}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
