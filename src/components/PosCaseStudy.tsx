import type { Project } from '../data/content'
import { useTheme } from '../theme/ThemeProvider'
import { CaseStudyFloatControls } from './CaseStudyFloatControls'
import { CaseStudyTopBar } from './CaseStudyTopBar'
import { NextProjectCard } from './NextProjectCard'

/** Figma full-frame export — 1200×24454, light study. */
const FULL = {
  src: '/assets/images/projects/pde-auto-group/case-study-full.png',
  width: 1200,
  height: 24454,
} as const

/**
 * POS case study — Figma design as-it-is (full export) in the coded page shell
 * (top bar, theme invert, next-project card, float controls).
 */
export function PosCaseStudy({
  project,
  backTo = '/projects',
  nextProject,
}: {
  project: Project
  backTo?: string
  nextProject?: Project
}) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const pageBg = isDark ? '#0a0a0a' : '#ffffff'
  const titleColor = isDark ? 'rgba(255,255,255,0.75)' : 'rgba(15,23,43,0.8)'
  const border = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.05)'

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden antialiased transition-colors duration-200"
      style={{ background: pageBg }}
    >
      <CaseStudyTopBar
        title={project.caseStudyTitle}
        backTo={backTo}
        titleColor={titleColor}
        border={border}
        background={pageBg}
        shellClassName="mx-auto flex w-full max-w-[1200px] items-center gap-3 px-[clamp(1rem,3vw,2rem)]"
      />

      <article
        className="relative mx-auto w-full transition-[filter] duration-200"
        style={{
          maxWidth: FULL.width,
          background: '#ffffff',
          filter: isDark ? 'invert(1) hue-rotate(180deg)' : 'none',
        }}
        data-case-invert={isDark ? '1' : '0'}
      >
        <h1 className="sr-only">{project.caseStudyTitle}</h1>
        <img
          src={FULL.src}
          alt={`${project.caseStudyTitle} — full Figma case study`}
          width={FULL.width}
          height={FULL.height}
          decoding="async"
          fetchPriority="high"
          draggable={false}
          className="block h-auto w-full select-none"
        />
      </article>

      {nextProject ? (
        <NextProjectCard project={nextProject} from={backTo} tone="orange" />
      ) : null}

      <CaseStudyFloatControls tone={isDark ? 'dark' : 'orange'} />
    </div>
  )
}
