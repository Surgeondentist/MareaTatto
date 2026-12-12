import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { FadeIn } from '../components/FadeIn'
import { LazyVideo } from '../components/LazyVideo'
import { LiveProjectButton } from '../components/LiveProjectButton'
import { fetchReviews, type ReviewsPayload } from '../lib/reviews'
import { MAPS_URL } from '../lib/whatsapp'

const TESTIMONIALS = [
  {
    src: '/testimonio1.mp4',
    quote:
      'Pude transformar una cicatriz que escondí por años. Sentí que por fin cerré un ciclo con amor.',
    name: 'Carlos R.',
  },
  {
    src: '/testimonio2.mp4',
    quote:
      'El acompañamiento psicológico hizo toda la diferencia. Lloré, sané y terminé con el tatuaje que soñaba.',
    name: 'Andrés P.',
  },
  {
    src: '/testimonio3.mp4',
    quote:
      'Es un ritual hermoso. No solo es arte: es encontrar una nueva narrativa para mi cuerpo.',
    name: 'Lucas M.',
  },
]

export function VoicesSection() {
  const [data, setData] = useState<ReviewsPayload | null>(null)

  useEffect(() => {
    fetchReviews().then(setData).catch(() => {})
  }, [])

  return (
    <section id="voces" className="px-5 py-20 sm:px-8 md:px-10 md:py-28">
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-6 text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 120px)' }}
        >
          Voces
        </h2>
        <p className="mx-auto mb-14 max-w-xl text-center font-light text-[#D7E2EA]/70">
          Historias que hoy se cuentan con orgullo — y opiniones públicas en
          Google.
        </p>
      </FadeIn>

      <div className="mx-auto mb-20 grid max-w-6xl gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.1} y={30}>
            <article className="overflow-hidden rounded-[28px] border border-[#D7E2EA]/20 bg-[#0a0a10]">
              <LazyVideo
                src={t.src}
                poster="/sanacion.png"
                className="aspect-[4/5] w-full object-cover"
                aria-label={`Video testimonial de ${t.name}`}
              />
              <div className="p-5">
                <p className="mb-3 font-light leading-relaxed text-[#D7E2EA]/85">
                  “{t.quote}”
                </p>
                <span className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA]/60">
                  {t.name}
                </span>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>

      <div id="reseñas-google" className="mx-auto max-w-5xl">
        <FadeIn delay={0.1} y={30}>
          <h3
            className="mb-8 text-center font-black uppercase text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}
          >
            Opiniones en Google
          </h3>
          {data?.rating != null ? (
            <p className="mb-8 text-center text-[#D7E2EA]/70">
              {data.rating} ★ · {data.user_ratings_total ?? '—'} reseñas
            </p>
          ) : null}
        </FadeIn>

        <div className="mb-10 grid gap-4 sm:grid-cols-2">
          {(data?.reviews ?? []).slice(0, 5).map((r, i) => (
            <FadeIn key={`${r.author_name}-${i}`} delay={i * 0.05} y={20}>
              <article className="rounded-2xl border border-[#D7E2EA]/15 p-5">
                <div className="mb-2 flex items-center gap-1">
                  {Array.from({ length: Math.min(5, r.rating) }).map((_, s) => (
                    <Star
                      key={s}
                      className="h-4 w-4 fill-[#D7E2EA] text-[#D7E2EA]"
                    />
                  ))}
                </div>
                <p className="mb-3 text-sm font-light leading-relaxed text-[#D7E2EA]/80">
                  {r.text}
                </p>
                <p className="text-xs uppercase tracking-wider text-[#D7E2EA]/50">
                  {r.author_name} · {r.relative_time_description}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="flex flex-col items-center gap-3">
          <LiveProjectButton
            href={data?.google_maps_url || MAPS_URL}
            label="Ver en Google"
          />
          <p className="max-w-md text-center text-xs text-[#D7E2EA]/40">
            Contenido de reseñas proporcionado por Google cuando la API de
            Places está activa; máximo cinco reseñas por consulta.
          </p>
        </div>
      </div>
    </section>
  )
}
