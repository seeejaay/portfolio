import type {
  PortfolioProject,
  PortfolioTechnologyGroup,
} from "@/types/project"
import natsuPreview from "@/public/resources/portfolio/natsuproductions.webp"
import tourislaPreview from "@/public/resources/portfolio/tourisla.webp"

export const portfolioSections = [
  { label: "Running", href: "/#running" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#work" },
  { label: "Technologies", href: "/#technologies" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
] as const

export const portfolioLinks = {
  github: "https://github.com/seeejaay",
  linkedin: "https://www.linkedin.com/in/cjmalabanan/",
}

export const portfolioEmailAddress = "malabanan.carljustine@gmail.com"

export const portfolioTechnologyGroups = [
  {
    title: "Frontend & mobile",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "React Router",
      "Tailwind CSS",
      "SvelteKit",
      "Shadcn UI",
    ],
  },
  {
    title: "Backend",
    technologies: [
      "C# / ASP.NET Core",
      "PHP / Laravel",
      "Node.js",
      "Express",
      "Python",
      "Kotlin",
    ],
  },
  {
    title: "Databases",
    technologies: ["PostgreSQL", "MySQL", "Microsoft SQL Server", "Supabase"],
  },
  {
    title: "Tools & integrations",
    technologies: [
      "Git",
      "GitHub",
      "Azure DevOps",
      "AWS (EC2, S3, RDS)",
      "Postman",
      "SonarQube",
      "REST APIs",
      "Google Maps API",
      "PayMongo SDK",
    ],
  },
] as const satisfies readonly PortfolioTechnologyGroup[]

export const portfolioProjects = [
  {
    id: "tourisla",
    title: "TourISLA",
    context: "Academic capstone",
    outcome:
      "A platform for an island municipality to manage local tourism information and move administrative records online.",
    contribution: "Full stack development",
    technologies: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "React Native",
      "Google Maps API",
      "PayMongo SDK",
    ],
    url: "https://tourisla.net",
    screenshot: {
      image: tourislaPreview,
      alt: "Visit TourISLA, shown here on its Bantayan Island homepage",
    },
  },
  {
    id: "natsu",
    title: "Natsu Productions",
    context: "Creative studio website",
    outcome:
      "A single-page website that showcases a video studio’s work and gives potential clients a direct way to get in touch.",
    contribution: "Web development",
    // Identified in the assets served by the live studio site.
    technologies: ["React", "React Router", "Tailwind CSS"],
    url: "https://natsuproductions.com",
    screenshot: {
      image: natsuPreview,
      alt: "Visit Natsu Productions, shown here on the studio homepage",
    },
  },
] as const satisfies readonly PortfolioProject[]
