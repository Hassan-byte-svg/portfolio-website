import { ImagePlaceholder } from '../components/ImagePlaceholder'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { aboutCopy, site } from '../data/content'
import { Button } from '../components/Button'

export function AboutPage() {
  return (
    <Section className="pb-16 pt-8 sm:pb-20 sm:pt-12">
      <SectionHeading eyebrow="About" title="Designing with empathy, building with purpose" />
      <div className="mx-auto mt-12 grid max-w-[980px] items-start gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        {/* Photo format via code: aspect ratio + face crop, no static designed plate */}
        <ImagePlaceholder
          src="/assets/images/about/portrait.jpg"
          alt="Waleed Khan"
          priority
          className="about-portrait aspect-[4/5] w-full bg-transparent"
          rounded="rounded-[20px]"
        />
        <div className="heading-sub space-y-5">
          {aboutCopy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            Contact:{' '}
            <a href={`mailto:${site.email}`} className="font-normal text-ink hover:opacity-60">
              {site.email}
            </a>
          </p>
          <div className="pt-2">
            <Button href={site.cvPath} download="Waleed-Khan-Updated-CV.pdf" variant="secondary">
              Download CV <span aria-hidden="true">↓</span>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
