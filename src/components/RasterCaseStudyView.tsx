import type { Project, TagTone } from '../data/content'
import { useTheme } from '../theme/ThemeProvider'
import { CaseStudyFloatControls } from './CaseStudyFloatControls'
import { CaseStudyTopBar } from './CaseStudyTopBar'
import { NextProjectCard } from './NextProjectCard'

/**
 * Figma case study as-it-is: full-frame PNG export in a coded page shell
 * (top bar, theme invert, next-project footer, brightness + page-up floats).
 */
export function RasterCaseStudyView({
  title,
  fullSrc,
  naturalWidth,
  naturalHeight,
  backTo = '/projects',
  nextProject,
  nativeTheme = 'dark',
  tone,
}: {
  title: string
  fullSrc: string
  naturalWidth: number
  naturalHeight: number
  backTo?: string
  nextProject?: Project
  /** Design’s baked-in look in the export. */
  nativeTheme?: 'dark' | 'light'
  /** Current study accent for the Next Project plate. */
  tone?: TagTone
}) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const invertStudy = theme !== nativeTheme

  const pageBg = isDark ? '#0a0a0a' : '#ffffff'
  const titleColor = isDark ? 'rgba(255,255,255,0.8)' : 'rgba(15,23,43,0.75)'
  const border = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,43,0.08)'
  const floatTone = isDark ? 'dark' : 'orange'

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden transition-colors duration-200"
      style={{ background: pageBg }}
    >
      <CaseStudyTopBar
        title={title}
        backTo={backTo}
        titleColor={titleColor}
        border={border}
        background={pageBg}
        shellClassName="mx-auto flex w-full max-w-[1200px] items-center gap-3 px-[clamp(1rem,3vw,2rem)]"
      />

      <div
        className="relative mx-auto w-full"
        style={{ maxWidth: naturalWidth }}
        data-case-invert={invertStudy ? '1' : '0'}
      >
        <img
          src={fullSrc}
          alt={title}
          width={naturalWidth}
          height={naturalHeight}
          decoding="async"
          fetchPriority="high"
          draggable={false}
          className="block h-auto w-full select-none transition-[filter] duration-200"
          style={{
            maxWidth: naturalWidth,
            background: nativeTheme === 'dark' ? '#000000' : '#ffffff',
            filter: invertStudy ? 'invert(1) hue-rotate(180deg)' : 'none',
          }}
        />
      </div>

      {nextProject ? (
        <NextProjectCard project={nextProject} from={backTo} tone={tone ?? nextProject.tagTone} />
      ) : null}

      <CaseStudyFloatControls tone={floatTone} />
    </div>
  )
}
