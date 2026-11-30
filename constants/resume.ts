import type { PortfolioExperience } from "@/types/resume"

export const portfolioExperience = [
  {
    organization: "People Dynamics Inc.",
    role: "Junior Full Stack Developer",
    start: "2026-09",
    finish: "Present",
    highlights: [
      "Maitained existing Laravel and SvelteKit applications, including bug fixes and feature enhancements.",
      "Addressed time-sensitive tickets and collaborated with cross-functional teams to ensure timely delivery of solutions.",
      "Refactored legacy code and implemented best practices to improve code quality and maintainability.",
    ],
  },
  {
    organization: "RELX · Reed Elsevier Shared Services Philippines",
    role: "Web Developer Intern",
    start: "2026-04",
    finish: "2026-07",
    highlights: [
      "Built a C# web application for searching an enterprise directory of more than 30,000 Active Directory accounts and exporting selected records for access provisioning.",
      "Built a Python synchronization tool with batching and retries to keep directory data flowing into production databases.",
      "Integrated SonarScanner for .NET and built a reusable Roslyn analyzer template for C# code reviews.",
    ],
  },
  {
    organization: "Red Core IT Solutions Inc.",
    role: "Full Stack Developer Intern",
    start: "2025-12",
    finish: "2026-03",
    highlights: [
      "Improved PostgreSQL and Microsoft SQL Server processing performance by 40% through indexing and query optimization.",
      "Migrated a core application to Laravel 12, moved legacy functions into separate services, and repaired Excel exports.",
      "Used Postman to test more than 50 API endpoints, including edge cases.",
    ],
  },
] as const satisfies readonly PortfolioExperience[]

export const portfolioEducation = {
  school: "FEU Institute of Technology",
  degree: "Bachelor of Science in Information Technology",
  specialization: "Web and Mobile Applications",
  start: "2022-08",
  finish: "2026-09",
} as const

export const portfolioCredentials = [
  "Civil Service Professional Eligibility",
  "IT Specialist in JavaScript, HTML & CSS, Networking, and Python",
  "Project Management Ready (PMI)",
] as const
