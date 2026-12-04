import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { Project } from '../data/content'
import { figmaProtoSrc } from './FigmaCaseStudyView'
import { ImagePlaceholder } from './ImagePlaceholder'
import { TagList } from './TagList'

const cardSurface = {
  blue: 'bg-transparent',
  green: 'bg-transparent',
  orange: 'bg-transparent',
} as const

const categoryColor = {
  blue: 'text-[#00A0C2]',
  green: 'text-[#75B798]',
  orange: 'text-[#E9A54C]',
} as const

/** Per-project screen frame — accent rim only, no filled plate behind the cover. */
const screenFrame = {
  blue: 'ring-1 ring-[#2F80FF]/45',
  green: 'ring-1 ring-[#75B798]/50',
  orange: 'ring-1 ring-[#E9A54C]/50',
} as const

function warmupFigma(nodeId: string) {
  if (typeof document === 'undefined' || !nodeId) return
  const href = figmaProtoSrc(nodeId)
  if (document.querySelector(`link[data-figma-warmup="${nodeId}"]`)) return
  const link = document.createElement('link')
  link.rel = 'prefetch'
  link.href = href
  link.dataset.figmaWarmup = nodeId
  document.head.appendChild(link)
}

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project
  priority?: boolean
}) {
  const location = useLocation()
  const cardRef = useRef<HTMLElement>(null)
  const href = `/projects/${project.slug}`
  const prefetch = () => warmupFigma(project.figmaNodeId)

  useEffect(() => {
    const node = cardRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        prefetch()
        observer.disconnect()
      },
      { rootMargin: '200px 0px', threshold: 0.15 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [project.figmaNodeId])

  return (
    <article
      ref={cardRef}
      className={`grid items-center gap-8 rounded-[28px] px-5 py-5 sm:px-8 sm:py-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:px-12 lg:py-8 ${cardSurface[project.tagTone]}`}
      onPointerEnter={prefetch}
    >
      <div className={`overflow-hidden rounded-[20px] ${screenFrame[project.tagTone]}`}>
        <ImagePlaceholder
          src={project.image}
          alt=""
          priority={priority}
          className="aspect-[1400/1030] w-full bg-transparent"
          rounded="rounded-[20px]"
        />
      </div>
      <div>
        <p className={`text-[16px] font-normal ${categoryColor[project.tagTone]}`}>{project.category}</p>
        <h3 className="mt-2 text-[30px] font-normal leading-[1.2] tracking-[-0.02em] text-ink sm:text-[36px] lg:text-[42px]">
          {project.title}
        </h3>
        <p className="mt-3 max-w-[520px] text-[17px] font-light leading-[1.5] text-copy">
          {project.summary}
        </p>
        <div className="mt-4">
          <TagList tags={project.tags} tone={project.tagTone} />
        </div>
        <Link
          to={href}
          state={{ from: `${location.pathname}${location.search}` }}
          onPointerDown={prefetch}
          onFocus={prefetch}
          className="mt-5 inline-flex items-center gap-2 text-[16px] font-normal text-ink transition-opacity hover:opacity-60"
        >
          View Case Study
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}
