import { ContactButton } from '../components/ContactButton'
import { FadeIn } from '../components/FadeIn'
import { LazyVideo } from '../components/LazyVideo'
import { MSG_ELIXIR, waUrl } from '../lib/whatsapp'

export function ElixirSection() {
  return (
    <section
      id="producto-elixir"
      className="px-5 py-20 sm:px-8 md:px-10 md:py-28"
      aria-labelledby="producto-elixir-title"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
        <FadeIn delay={0.1} y={40}>
          <div className="overflow-hidden rounded-[32px] border border-[#D7E2EA]/20 bg-[#08080c] shadow-2xl sm:rounded-[40px]">
            <LazyVideo
              src="/producto-elixir-promo.mp4"
              poster="/producto-elixir-laminado.png"
              className="block max-h-[min(72vh,640px)] w-full object-contain"
              aria-label="Elixir Laminado Profesional: dos frascos de 120 ml"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.2} y={40}>
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA]/70">
              Producto profesional
            </p>
            <h2
              id="producto-elixir-title"
              className="hero-heading mb-4 font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2rem, 6vw, 4.5rem)' }}
            >
              Elixir Laminado
            </h2>
            <p className="mb-4 text-[#D7E2EA]/80">
              Bio-Technology Straightening · 120 ml / 4.05 fl. oz. ·{' '}
              <span className="rounded-full border border-[#D7E2EA]/30 px-2 py-0.5 text-xs uppercase tracking-wider">
                Pro Size
              </span>
            </p>
            <p className="mb-8 max-w-md font-light leading-relaxed text-[#D7E2EA]/70">
              Línea de uso profesional para un acabado laminado con enfoque en
              ciencia y cuidado del cabello. Ideal si buscas resultados de
              estudio con el mismo estándar que aplicamos en Marea.
            </p>
            <ContactButton
              href={waUrl(MSG_ELIXIR)}
              label="Comprar"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
