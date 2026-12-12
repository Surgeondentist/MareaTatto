import { useEffect, useRef } from 'react'

type LazyVideoProps = {
  src: string
  poster?: string
  className?: string
  'aria-label'?: string
}

export function LazyVideo({
  src,
  poster,
  className,
  'aria-label': ariaLabel,
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    const reduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { rootMargin: '80px', threshold: 0.15 },
    )

    io.observe(video)
    return () => io.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={ariaLabel}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}
