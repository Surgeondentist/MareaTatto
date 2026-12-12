import { AnimatedText } from '../components/AnimatedText'
import { ContactButton } from '../components/ContactButton'
import { FadeIn } from '../components/FadeIn'

const ABOUT_COPY =
  'Marea Tattoo Studio nació para las personas que desean transformar cicatrices, marcas o momentos difíciles en símbolos de resiliencia. Combinamos acompañamiento terapéutico con un proceso creativo íntimo, para que cada tatuaje sea una experiencia de sanación real.'

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-20 sm:px-8 md:px-10"
    >
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute left-[1%] top-[8%] hidden w-[100px] opacity-80 sm:block sm:w-[140px] md:left-[4%] md:w-[180px]"
      >
        <img src="/tatto1.png" alt="" className="h-auto w-full rounded-2xl" />
      </FadeIn>

      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[10%] left-[3%] hidden w-[90px] opacity-80 sm:block sm:w-[120px] md:left-[10%] md:w-[160px]"
      >
        <img src="/tatto2.png" alt="" className="h-auto w-full rounded-2xl" />
      </FadeIn>

      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute right-[1%] top-[8%] hidden w-[100px] opacity-80 sm:block sm:w-[140px] md:right-[4%] md:w-[180px]"
      >
        <img src="/tatto3.png" alt="" className="h-auto w-full rounded-2xl" />
      </FadeIn>

      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute bottom-[10%] right-[3%] hidden w-[110px] opacity-80 sm:block sm:w-[140px] md:right-[10%] md:w-[180px]"
      >
        <img
          src="/mareaback1.png"
          alt=""
          className="h-auto w-full rounded-2xl"
        />
      </FadeIn>

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              Sobre Marea
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_COPY}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <div className="mt-16 sm:mt-20 md:mt-24">
          <ContactButton label="Reserva tu cita" />
        </div>
      </div>
    </section>
  )
}
