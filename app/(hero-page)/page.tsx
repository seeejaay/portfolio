import { PortfolioHero } from "@/components/sections/PortfolioHero"
import { PortfolioWork } from "@/components/sections/PortfolioWork"
import {
  PortfolioAbout,
  PortfolioContact,
} from "@/components/sections/PortfolioProfile"
import {
  PortfolioEducation,
  PortfolioExperience,
} from "@/components/sections/PortfolioResume"
import { PortfolioTechnology } from "@/components/sections/PortfolioTechnology"
import {
  portfolioProjects,
  portfolioTechnologyGroups,
} from "@/constants/portfolio"

export default function PortfolioPage() {
  return (
    <div className="portfolio-container">
      <PortfolioHero />
      <PortfolioExperience />
      <PortfolioAbout />
      <PortfolioWork />
      <PortfolioTechnology
        groups={portfolioTechnologyGroups}
        projects={portfolioProjects.map((project) => ({
          id: project.id,
          title: project.title,
          technologies: project.technologies,
        }))}
      />
      <PortfolioEducation />
      <PortfolioContact />
    </div>
  )
}
