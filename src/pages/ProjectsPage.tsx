import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { WorkMarquee } from '../components/WorkMarquee'
import { projects } from '../data/content'

export function ProjectsPage() {
  return (
    <>
      <Section
        className="pb-8 pt-8 sm:pb-12 sm:pt-12"
        innerClassName="max-w-[1680px]"
      >
        <SectionHeading
          eyebrow="Work"
          title="Featured Case Studies"
          description="I solve complex problems through human centered design combining research, usability principles and design thinking to create experiences that truly matter."
        />
        <div className="mt-8 flex flex-col gap-4">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index < 2} />
          ))}
        </div>
      </Section>
      <Section className="pb-4 pt-6 sm:pb-6 sm:pt-8" innerClassName="max-w-[1680px]">
        <SectionHeading
          eyebrow="More work"
          title="Other Projects"
          description="Selected product and brand work beyond the featured case studies."
        />
      </Section>
      <WorkMarquee />
    </>
  )
}
