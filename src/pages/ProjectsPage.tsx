import { ProjectCard } from '../components/ProjectCard'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { WorkMarquee } from '../components/WorkMarquee'
import { projects } from '../data/content'

export function ProjectsPage() {
  return (
    <>
      <section className="pb-8 pt-8 sm:pb-12 sm:pt-12">
        <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Work"
            title="Featured Case Studies"
            description="I solve complex problems through human centered design combining research, usability principles and design thinking to create experiences that truly matter."
          />
        </div>
        <div className="mt-8 flex flex-col gap-4 sm:gap-5">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index < 2} />
          ))}
        </div>
      </section>

      <Section className="pb-2 pt-8 sm:pb-4 sm:pt-10">
        <SectionHeading
          title="Other Projects"
          description="A growing set of product, brand, and marketplace explorations beyond the featured case studies."
        />
      </Section>
      <WorkMarquee />
    </>
  )
}
