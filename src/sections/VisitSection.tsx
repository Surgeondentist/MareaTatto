import { FadeIn } from '../components/FadeIn'
import { LiveProjectButton } from '../components/LiveProjectButton'
import { MAPS_EMBED, MAPS_URL } from '../lib/whatsapp'

const FAQ = [
  {
    q: '¿Duele más un tatuaje terapéutico que uno tradicional?',
    a: 'La sensación es similar a cualquier tatuaje: depende de la zona y tu umbral. Lo que sí cambia es el ritmo: respetamos pausas, respiración y tu estado emocional para que el cuerpo no se sienta en alerta constante.',
  },
  {
    q: '¿Cuánto dura el proceso completo?',
    a: 'Suele incluir una conversación inicial, sesiones de diseño y el día del ritual. El tiempo total varía según la complejidad del diseño y tu disponibilidad; en la primera charla te damos un calendario claro.',
  },
  {
    q: '¿Puedo cancelar o reprogramar mi cita?',
    a: 'Sí. Te pedimos avisar con la mayor anticipación posible para ofrecer tu cupo a otra persona en lista de espera. Los detalles de política de reserva los acordamos contigo al confirmar.',
  },
  {
    q: '¿Trabajan con cicatrices o marcas sensibles?',
    a: 'Es uno de nuestros enfoques. Evaluamos la piel y tu historia en conjunto con profesionales de salud mental para proponer una técnica y un diseño acordes a tu caso.',
  },
  {
    q: '¿La primera conversación tiene costo?',
    a: 'La primera conversación exploratoria por los canales que indicamos en la web está pensada para orientarte sin compromiso. Te explicamos cómo seguir si decides que Marea es tu siguiente paso.',
  },
]

export function VisitSection() {
  return (
    <section id="mapa" className="px-5 py-20 sm:px-8 md:px-10 md:py-28">
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-6 text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 120px)' }}
        >
          Visítanos
        </h2>
        <p className="mx-auto mb-14 max-w-xl text-center font-light text-[#D7E2EA]/70">
          Nuestro estudio en Bogotá — espacio íntimo y seguro.
        </p>
      </FadeIn>

      <div className="mx-auto mb-20 grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <FadeIn delay={0.1} y={30}>
          <h3 className="mb-3 text-2xl font-medium uppercase tracking-wide text-[#D7E2EA]">
            Marea Tattoo Studio
          </h3>
          <p className="mb-6 font-light leading-relaxed text-[#D7E2EA]/70">
            Cra 75 # 24-36, Bogotá, Colombia 110931
            <br />
            Citas con reserva previa · Horario flexible
          </p>
          <LiveProjectButton href={MAPS_URL} label="Abrir en Maps" />
        </FadeIn>

        <FadeIn delay={0.2} y={30}>
          <div className="overflow-hidden rounded-[28px] border border-[#D7E2EA]/20">
            <iframe
              src={MAPS_EMBED}
              width="100%"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Marea Tattoo Studio"
            />
          </div>
        </FadeIn>
      </div>

      <div id="faq" className="mx-auto max-w-3xl">
        <FadeIn delay={0} y={30}>
          <h3
            className="mb-10 text-center font-black uppercase text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1.75rem, 5vw, 3.5rem)' }}
          >
            FAQ
          </h3>
        </FadeIn>

        <div className="space-y-0">
          {FAQ.map((item, i) => (
            <FadeIn key={item.q} delay={i * 0.05} y={20}>
              <details className="group border-b border-[#D7E2EA]/15 py-5">
                <summary className="cursor-pointer list-none font-medium uppercase tracking-wide text-[#D7E2EA] marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="text-[#D7E2EA]/40 transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 font-light leading-relaxed text-[#D7E2EA]/65">
                  {item.a}
                </p>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
