import { useEffect, useRef, useState } from 'react'
import { createTornPaper } from '../lib/tornPaperEngine'

type TornPaperCanvasProps = {
  paperSrc: string
  underSrc: string
  handSrc?: string
  paperAspect?: number
  underAspect?: number
  className?: string
  hint?: string
}

function usePreferStaticHero() {
  const [staticHero, setStaticHero] = useState(() => {
    if (typeof window === 'undefined') return true
    return (
      window.matchMedia('(max-width: 767px)').matches ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  })

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)')
    const mqCoarse = window.matchMedia('(pointer: coarse)')
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setStaticHero(mqMobile.matches || mqCoarse.matches || mqReduce.matches)
    }
    sync()
    mqMobile.addEventListener('change', sync)
    mqCoarse.addEventListener('change', sync)
    mqReduce.addEventListener('change', sync)
    return () => {
      mqMobile.removeEventListener('change', sync)
      mqCoarse.removeEventListener('change', sync)
      mqReduce.removeEventListener('change', sync)
    }
  }, [])

  return staticHero
}

/** Hero estático nítido (móvil / touch): sin WebGL, scroll libre. */
function StaticTornHero({
  paperSrc,
  underSrc,
}: {
  paperSrc: string
  underSrc: string
}) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
        src={underSrc}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        decoding="async"
        fetchPriority="high"
      />
      <img
        src={paperSrc}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        decoding="async"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 42% 38% at 50% 48%, transparent 0%, transparent 42%, #000 58%)',
          maskImage:
            'radial-gradient(ellipse 42% 38% at 50% 48%, transparent 0%, transparent 42%, #000 58%)',
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[38%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-[40%] opacity-40"
        style={{
          boxShadow: '0 0 0 2px rgba(251,250,246,0.55), 0 0 40px rgba(0,0,0,0.35) inset',
        }}
      />
    </div>
  )
}

export function TornPaperCanvas({
  paperSrc,
  underSrc,
  handSrc,
  paperAspect,
  underAspect,
  className = '',
  hint = 'Mueve para rasgar',
}: TornPaperCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)
  const [hintGone, setHintGone] = useState(false)
  const staticHero = usePreferStaticHero()

  useEffect(() => {
    if (staticHero) return
    const canvas = canvasRef.current
    if (!canvas) return

    const handle = createTornPaper(canvas, {
      paperSrc,
      underSrc,
      handSrc,
      paperAspect,
      underAspect,
      observeEl: wrapRef.current,
      onFallback: () => setFallback(true),
      onFirstPointer: () => setHintGone(true),
    })

    return () => handle.destroy()
  }, [staticHero, paperSrc, underSrc, handSrc, paperAspect, underAspect])

  if (staticHero || fallback) {
    return (
      <div ref={wrapRef} className={`absolute inset-0 ${className}`}>
        <StaticTornHero paperSrc={paperSrc} underSrc={underSrc} />
      </div>
    )
  }

  return (
    <div ref={wrapRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="h-full w-full cursor-crosshair"
        style={{ touchAction: 'pan-y' }}
        aria-hidden="true"
      />
      {hint ? (
        <p
          className={`pointer-events-none absolute bottom-8 left-1/2 z-[1] -translate-x-1/2 text-[11px] uppercase tracking-[0.14em] text-white transition-opacity duration-500 ${
            hintGone ? 'opacity-0' : 'opacity-90'
          }`}
          style={{ textShadow: '0 1px 8px rgba(0,0,0,0.4)' }}
        >
          {hint}
        </p>
      ) : null}
    </div>
  )
}
