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

  useEffect(() => {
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
  }, [paperSrc, underSrc, handSrc, paperAspect, underAspect])

  return (
    <div ref={wrapRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      {fallback ? (
        <img
          src={paperSrc}
          alt=""
          className="h-full w-full object-cover"
          decoding="async"
        />
      ) : (
        <canvas
          ref={canvasRef}
          className="h-full w-full cursor-crosshair touch-none"
          aria-hidden="true"
        />
      )}
      {!fallback && hint ? (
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
