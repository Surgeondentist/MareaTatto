import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { LiveProjectButton } from '../components/LiveProjectButton'
import { LazyVideo } from '../components/LazyVideo'

type Project = {
  number: string
  category: string
  name: string
  images: {
    col1Top: string
    col1Bottom: string
    col2: string
    col2IsVideo?: boolean
  }
}

const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Estudio',
    name: 'Rituales en piel',
    images: {
      col1Top: '/tatto1.png',
      col1Bottom: '/tatto2.png',
      col2: '/video1.mp4',
      col2IsVideo: true,
    },
  },
  {
    number: '02',
    category: 'Proceso',
    name: 'Sanación consciente',
    images: {
      col1Top: '/sanacion.png',
      col1Bottom: '/tatto3.png',
      col2: '/video3.mp4',
      col2IsVideo: true,
    },
  },
  {
    number: '03',
    category: 'Estudio',
    name: 'Detalle & atmósfera',
    images: {
      col1Top: '/mareaback1.png',
      col1Bottom: '/hero-slide-3.png',
      col2: '/video7.mp4',
      col2IsVideo: true,
    },
  },
]

function ProjectCard({
  project,
  index,
  total,
}: {
  project: Project
  index: number
  total: number
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div ref={containerRef} className="mb-8 min-h-0 md:mb-0 md:h-[85vh]">
      <motion.div
        style={{
          scale,
          top: `calc(5rem + ${index * 28}px)`,
        }}
        className="relative md:sticky"
      >
        <article className="rounded-[24px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-3 sm:rounded-[40px] sm:p-4 md:rounded-[60px] md:p-8">
          <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-wrap items-end gap-4 sm:gap-6">
              <span
                className="font-black leading-none text-[#D7E2EA]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {project.number}
              </span>
              <div className="pb-2 sm:pb-4">
                <p className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA]/70 sm:text-base">
                  {project.category}
                </p>
                <h3
                  className="font-medium uppercase text-[#D7E2EA]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {project.name}
                </h3>
              </div>
            </div>
            <LiveProjectButton href="#voces" label="Ver voces" />
          </div>

          <div className="flex gap-2 sm:gap-4 md:gap-5">
            <div className="flex w-[40%] flex-col gap-2 sm:gap-4">
              <img
                src={project.images.col1Top}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full rounded-[20px] object-cover sm:rounded-[40px] md:rounded-[60px]"
                style={{ height: 'clamp(100px, 16vw, 230px)' }}
              />
              <img
                src={project.images.col1Bottom}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full rounded-[20px] object-cover sm:rounded-[40px] md:rounded-[60px]"
                style={{ height: 'clamp(120px, 22vw, 340px)' }}
              />
            </div>
            <div className="w-[60%]">
              {project.images.col2IsVideo ? (
                <LazyVideo
                  src={project.images.col2}
                  poster="/sanacion.png"
                  className="h-full min-h-[200px] w-full rounded-[20px] object-cover sm:min-h-[300px] sm:rounded-[40px] md:rounded-[60px]"
                  aria-label={project.name}
                />
              ) : (
                <img
                  src={project.images.col2}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-full w-full rounded-[20px] object-cover sm:rounded-[40px] md:rounded-[60px]"
                />
              )}
            </div>
          </div>
        </article>
      </motion.div>
    </div>
  )
}

export function ProjectsSection() {
  return (
    <section
      id="proyectos"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <h2
        className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Proyecto
      </h2>

      <div className="mx-auto max-w-6xl">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            total={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  )
}
