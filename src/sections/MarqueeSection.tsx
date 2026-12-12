import { useEffect, useRef, useState } from 'react'

const ROW_1 = [
  '/hero-slide-1.png',
  '/hero-slide-2.png',
  '/hero-slide-3.png',
  '/hero-slide-4.png',
  '/tatto1.png',
  '/tatto2.png',
  '/sanacion.png',
]

const ROW_2 = [
  '/hero-slide-5.png',
  '/hero-slide-6.png',
  '/hero-slide-7.png',
  '/tatto3.png',
  '/mareaback1.png',
  '/producto-elixir-laminado.png',
]

function triple(images: string[]) {
  return [...images, ...images, ...images]
}

function MarqueeRow({
  images,
  translateX,
}: {
  images: string[]
  translateX: number
}) {
  return (
    <div
      className="flex gap-3"
      style={{
        transform: `translateX(${translateX}px)`,
        willChange: 'transform',
      }}
    >
      {images.map((src, i) => (
        <img
          key={`${src}-${i}`}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-[140px] w-[220px] shrink-0 rounded-xl object-cover sm:h-[200px] sm:w-[320px] sm:rounded-2xl md:h-[270px] md:w-[420px]"
        />
      ))}
    </div>
  )
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current
      if (!section) return
      const sectionTop = section.offsetTop
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="overflow-x-hidden bg-[#0C0C0C] pb-10 pt-16 sm:pt-32 md:pt-40"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-3">
        <MarqueeRow images={triple(ROW_1)} translateX={offset - 200} />
        <MarqueeRow images={triple(ROW_2)} translateX={-(offset - 200)} />
      </div>
    </section>
  )
}
