import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { FadeIn } from '../components/FadeIn'
import { waUrl } from '../lib/whatsapp'

export function Privacy() {
  return (
    <div className="min-h-screen bg-[#0C0C0C] font-kanit text-[#D7E2EA]">
      <div className="px-5 pt-8 sm:px-8 md:px-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-[#D7E2EA]/70 transition hover:opacity-70"
        >
          <ArrowLeft className="h-4 w-4" />
          Inicio
        </Link>
      </div>

      <main className="mx-auto max-w-2xl px-5 py-16 sm:px-8">
        <FadeIn delay={0} y={30}>
          <h1 className="mb-6 text-3xl font-black uppercase tracking-tight md:text-4xl">
            Privacidad y datos
          </h1>
          <p className="mb-6 font-light leading-relaxed text-[#D7E2EA]/70">
            En Marea Tattoo Studio valoramos tu confianza. Esta página resume,
            en lenguaje claro, cómo tratamos la información cuando nos contactas
            desde este sitio web o por WhatsApp, Instagram o Facebook.
          </p>

          <h2 className="mb-3 mt-10 text-lg font-medium uppercase tracking-wide">
            Responsable
          </h2>
          <p className="mb-4 font-light text-[#D7E2EA]/70">
            Marea Tattoo Studio, con domicilio en Cra 75 # 24-36, Bogotá,
            Colombia. Puedes escribirnos al{' '}
            <a href={waUrl()} className="underline underline-offset-2">
              WhatsApp
            </a>{' '}
            publicado en la web para consultas sobre datos personales.
          </p>

          <h2 className="mb-3 mt-10 text-lg font-medium uppercase tracking-wide">
            Qué datos tratamos
          </h2>
          <p className="mb-4 font-light text-[#D7E2EA]/70">
            Principalmente los que tú nos envías al contactarnos: nombre,
            teléfono, mensaje e información sobre la consulta o cita que
            solicitas. No vendemos datos personales.
          </p>

          <h2 className="mb-3 mt-10 text-lg font-medium uppercase tracking-wide">
            Finalidad
          </h2>
          <p className="mb-4 font-light text-[#D7E2EA]/70">
            Usamos esa información para responderte, agendar, prestar el
            servicio de tatuaje terapéutico y mejorar la atención. Analítica web
            (p. ej. Google Analytics) puede usarse de forma agregada para
            entender el uso del sitio.
          </p>

          <h2 className="mb-3 mt-10 text-lg font-medium uppercase tracking-wide">
            Conservación y derechos
          </h2>
          <p className="mb-4 font-light text-[#D7E2EA]/70">
            Conservamos la información el tiempo necesario para la relación
            comercial o las obligaciones legales. Puedes solicitar acceso,
            corrección o eliminación contactándonos por los canales publicados.
          </p>
        </FadeIn>
      </main>
    </div>
  )
}
