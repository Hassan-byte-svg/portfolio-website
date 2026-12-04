export const site = {
  name: "Waleed Khan-Product Designer",
  email: "wk5993030@gmail.com",
  year: 2026,
  cvPath: "/assets/CV.pdf",
  headline:
    "Design, leadership and strategy for mission-critical environments.",
  intro:
    "I solve complex problems through human centered design combining research, usability principles and design thinking to create experiences that truly matter",
  social: {
    behance: "https://www.behance.net/waleedkhan7023",
    linkedin: "https://www.linkedin.com/in/waleed-khan-606869290/",
    x: "https://x.com/",
  },
} as const

export const aboutCopy = [
  "I'm a UX/UI Designer passionate about creating digital experiences that are not only visually appealing but deeply rooted in user needs and business goals. My approach centers on understanding the why behind every design decision.",
  "With a foundation in design thinking and user research, I bridge the gap between complex problems and elegant solutions. I believe great design is invisible—it guides users naturally, removes friction, and creates moments of delight without demanding attention.",
  "My process begins with deep user empathy, evolves through iterative prototyping, and is validated through rigorous testing. Every pixel serves a purpose, every interaction tells a story, and every solution is measured against real user outcomes.",
] as const

export type ProjectLayout = "ai-reply" | "desktop" | "pde"

export type TagTone = "blue" | "green" | "orange"

export type Project = {
  slug: string
  title: string
  caseStudyTitle: string
  category: string
  tagTone: TagTone
  summary: string
  year: string
  role: string
  platform: string
  duration: string
  image: string
  video: string
  gallery: string[]
  layout: ProjectLayout
  tags: string[]
  figmaNodeId: string
  /** Short title + line used on the “Next Project” end card. */
  nextCard: { heading: string; subtitle: string }
  /** Full Figma PNG export for sharp in-site case study (width × height). */
  caseStudyFull?: { src: string; width: number; height: number }
}

export const projects: Project[] = [
  {
    slug: "ai-supply-management",
    title: "AI Reply Messaging App",
    caseStudyTitle: "Case study of AI Reply",
    category: "Mobile App Design",
    tagTone: "blue",
    summary:
      "A quick 2-minute glimpse into how I turn complex problems into elegant, human-centered solutions.",
    year: "2024",
    role: "Product Designer (UI/UX)",
    platform: "Android Mobile",
    duration: "3.5 Mon",
    image: "/assets/images/projects/ai-supply-management/cover.jpg",
    video: "/assets/videos/projects/ai-supply-management.mp4",
    gallery: [
      "/assets/images/projects/ai-supply-management/01.jpg",
      "/assets/images/projects/ai-supply-management/02.jpg",
    ],
    layout: "ai-reply",
    figmaNodeId: "40-376",
    nextCard: {
      heading: "AI Reply",
      subtitle: "Messaging app powered by smart replies",
    },
    caseStudyFull: {
      src: "/assets/images/projects/ai-supply-management/case-study-full.png",
      width: 1200,
      height: 14216,
    },
    tags: [
      "Human-AI Interaction",
      "Product Design",
      "Flows UI",
      "UX Thinking",
      "UX Research",
      "User Experience",
    ],
  },
  {
    slug: "track-my-time",
    title: "ThinkFlow macOS Productivity App",
    caseStudyTitle: "ThinkFlow macOS Productivity App",
    category: "macOS Productivity App",
    tagTone: "green",
    summary: "Stay in flow, even when your work changes.",
    year: "2024",
    role: "UX Design",
    platform: "macOS",
    duration: "2024",
    image: "/assets/images/projects/track-my-time/cover.jpg",
    video: "/assets/videos/projects/track-my-time.mp4",
    gallery: [
      "/assets/images/projects/track-my-time/desktop-01.jpg",
      "/assets/images/projects/track-my-time/desktop-02.jpg",
    ],
    layout: "desktop",
    figmaNodeId: "40-717",
    nextCard: {
      heading: "ThinkFlow",
      subtitle: "macOS productivity that stays in flow",
    },
    caseStudyFull: {
      src: "/assets/images/projects/track-my-time/case-study-full.png",
      width: 1200,
      height: 19070,
    },
    tags: [
      "macOS",
      "Productivity",
      "Product Design",
      "UX Thinking",
      "UX Research",
      "User Experience",
    ],
  },
  {
    slug: "pde-auto-group",
    title: "POS Auto Spare Parts Web Application",
    caseStudyTitle: "POS Auto Spare Parts Web Application",
    category: "Software Application",
    tagTone: "orange",
    summary: "Stay in flow, even when your work changes.",
    year: "2023",
    role: "UX UI",
    platform: "Web",
    duration: "2023",
    image: "/assets/images/projects/pde-auto-group/cover.jpg",
    video: "/assets/videos/projects/pde-auto-group.mp4",
    gallery: [
      "/assets/images/projects/pde-auto-group/thumbnail.jpg",
      "/assets/images/projects/pde-auto-group/pos.jpg",
    ],
    layout: "pde",
    figmaNodeId: "40-3055",
    nextCard: {
      heading: "Point of Sale",
      subtitle: "For an auto spare parts company",
    },
    caseStudyFull: {
      src: "/assets/images/projects/pde-auto-group/case-study-full.png",
      width: 1200,
      height: 24454,
    },
    tags: [
      "macOS",
      "Productivity",
      "Product Design",
      "UX Thinking",
      "UX Research",
      "User Experience",
    ],
  },
]

export const projectRedirects: Record<string, string> = {
  "ai-powered-messaging": "ai-supply-management",
  "pos-auto-spare-parts": "pde-auto-group",
}

export type ResearchItem = {
  slug: string
  title: string
  summary: string
  year: string
  file: string
  image: string
}

export const research: ResearchItem[] = [
  {
    slug: "research-01",
    title: "Research 01",
    summary: "Add the research title, abstract, and PDF using the paths in this data file.",
    year: "2024",
    file: "/assets/research/research-01.pdf",
    image: "/assets/images/research/research-01.jpg",
  },
  {
    slug: "research-02",
    title: "Research 02",
    summary: "Add the research title, abstract, and PDF using the paths in this data file.",
    year: "2023",
    file: "/assets/research/research-02.pdf",
    image: "/assets/images/research/research-02.jpg",
  },
]

export const fieldExposure = [
  { role: "UI/UX Design Internship", company: "Filmbailly", year: "2023" },
  { role: "UI/UX Designer", company: "Softvionist", year: "2024" },
  { role: "UI/UX Design Specialist", company: "ReadyChatAI", year: "2025" },
  {
    role: "Product Designer and Researcher",
    company: "EuroJet Intercontinental",
    year: "2026",
  },
]

export const testimonials = [
  {
    quote:
      "Waleed Khan is focused and dedicated professional with great UX Design skills. His attention to detail and professionalism are outstanding, delivering work that exceeds expectations. He went above and beyond, deliver on time and was very proactive with his communication.",
    name: "ryan_nguyen",
    role: "Online International Client",
    avatar: "/assets/images/testimonials/01.jpg",
  },
  {
    quote:
      "This was the second time I am working with Waleed. Ready to discuss problems, takes his time to understand the challenge and comes with solutions. Will continue in the near future working with him for sure.",
    name: "ryan_nguyen",
    role: "Online International Client",
    avatar: "/assets/images/testimonials/02.jpg",
  },
  {
    quote:
      "amazing, quick turnaround and followed the specification requested.",
    name: "ryan_nguyen",
    role: "Online International Client",
    avatar: "/assets/images/testimonials/03.jpg",
  },
]

export const logos = [
  { src: "/assets/images/logos/readychat.png", alt: "ReadyChatAI" },
  { src: "/assets/images/logos/ait.png", alt: "AIT" },
  { src: "/assets/images/logos/mark.png", alt: "Mark" },
  { src: "/assets/images/logos/ait.png", alt: "AIT" },
]

export const showcaseShots = [
  {
    src: "/assets/images/showcase/shot-01.png",
    alt: "FirstBuild AI workflow marketplace on a laptop",
    title: "FirstBuild",
    subtitle: "AI Workflow Marketplace",
  },
  {
    src: "/assets/images/showcase/shot-02.png",
    alt: "AI Reply smart messaging app on two phones",
    title: "AI Reply",
    subtitle: "Smart Messaging with AI Assistance",
  },
  {
    src: "/assets/images/showcase/shot-03.png",
    alt: "Translate Text app chat and onboarding screens",
    title: "Translate Text",
    subtitle: "Real-time chat translation",
  },
  {
    src: "/assets/images/showcase/shot-04.png",
    alt: "BM EXPERTS website on laptop and phone",
    title: "BM EXPERTS",
    subtitle: "Growth functions in one system",
  },
  {
    src: "/assets/images/showcase/shot-05.png",
    alt: "Mosiqi music platform laptop and phone mockup",
    title: "Mosiqi",
    subtitle: "Music, artists & culture platform",
  },
  {
    src: "/assets/images/showcase/shot-06.png",
    alt: "Task manager app on three phones",
    title: "Task Manager",
    subtitle: "Organize, plan, and get more done",
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

/** Next project in the Work list (wraps around). */
export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index < 0) return undefined
  return projects[(index + 1) % projects.length]
}

export function getResearch(slug: string) {
  return research.find((item) => item.slug === slug)
}
