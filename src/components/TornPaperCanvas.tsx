import { useEffect, useRef, useState } from 'react'
import { createTornPaper } from '../lib/tornPaperEngine'

type TornPaperCanvasProps = {
  paperSrc: string
  underSrc: string
  handSrc?: string
  className?: string
  hint?: string
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return reduced
}

/** Rasgado CSS nítido en móvil — object-cover, sin WebGL, sin capturar touch. */
function StaticTornHero({
  paperSrc,
  underSrc,
}: {
  paperSrc: string
  underSrc: string
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
      style={{ contain: 'paint' }}
    >
      <img
        src={underSrc}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        decoding="async"
        fetchPriority="high"
        draggable={false}
      />
      <img
        src={paperSrc}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        decoding="async"
        fetchPriority="high"
        draggable={false}
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 48% 40% at 50% 46%, transparent 0%, transparent 38%, #000 56%, #000 100%)',
          maskImage:
            'radial-gradient(ellipse 48% 40% at 50% 46%, transparent 0%, transparent 38%, #000 56%, #000 100%)',
        }}
      />
      {/* Borde de papel */}
      <div
        className="absolute left-1/2 top-[46%] h-[42%] w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-[45%]"
        style={{
          boxShadow:
            '0 0 0 1.5px rgba(251,250,246,0.65), inset 0 0 28px rgba(0,0,0,0.35)',
          WebkitMaskImage:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 62%, #000 78%)',
          maskImage:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 62%, #000 78%)',
        }}
      />
    </div>
  )
}

export function TornPaperCanvas({
  paperSrc,
  underSrc,
  handSrc,
  className = '',
  hint = 'Mueve para rasgar',
}: TornPaperCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)
  const [hintGone, setHintGone] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current
    if (!canvas) return

    const handle = createTornPaper(canvas, {
      paperSrc,
      underSrc,
      handSrc,
      observeEl: wrapRef.current,
      onFallback: () => setFallback(true),
      onFirstPointer: () => setHintGone(true),
    })

    return () => handle.destroy()
  }, [reduced, paperSrc, underSrc, handSrc])

  if (reduced || fallback) {
    return (
      <div
        ref={wrapRef}
        className={`pointer-events-none absolute inset-0 ${className}`}
      >
        <StaticTornHero paperSrc={paperSrc} underSrc={underSrc} />
      </div>
    )
  }

  return (
    <div
      ref={wrapRef}
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ contain: 'paint' }}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none block h-full w-full"
        aria-hidden="true"
      />
      {/* Solo móvil: el dedo rasga arriba; el borde inferior queda libre para hacer scroll */}
      <div
        className="pointer-events-auto absolute inset-x-0 top-0 z-[2] md:hidden"
        style={{ bottom: 'max(148px, 26%)', touchAction: 'none' }}
        aria-hidden="true"
      />
      {hint ? (
        <p
          className={`absolute bottom-8 left-1/2 z-[1] -translate-x-1/2 text-[11px] uppercase tracking-[0.14em] text-white transition-opacity duration-500 ${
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
