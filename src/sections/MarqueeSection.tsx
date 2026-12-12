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
  heightClass,
}: {
  images: string[]
  translateX: number
  heightClass: string
}) {
  return (
    <div
      className={`relative w-full max-w-full ${heightClass} overflow-hidden`}
      style={{ contain: 'paint' }}
    >
      <div
        className="absolute left-0 top-0 flex h-full gap-3"
        style={{
          transform: `translate3d(${translateX}px, 0, 0)`,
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
            draggable={false}
            className="h-full w-[220px] shrink-0 rounded-xl object-cover sm:w-[320px] sm:rounded-2xl md:w-[420px]"
          />
        ))}
      </div>
    </div>
  )
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const section = sectionRef.current
        if (section) {
          const sectionTop = section.offsetTop
          setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.25)
        }
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pb-10 pt-16 sm:pt-32 md:pt-40"
      aria-hidden="true"
    >
      <div className="flex flex-col gap-3">
        <MarqueeRow
          images={triple(ROW_1)}
          translateX={offset - 200}
          heightClass="h-[140px] sm:h-[200px] md:h-[270px]"
        />
        <MarqueeRow
          images={triple(ROW_2)}
          translateX={-(offset - 200)}
          heightClass="h-[140px] sm:h-[200px] md:h-[270px]"
        />
      </div>
    </section>
  )
}
