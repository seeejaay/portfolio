import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { portfolioLinks, portfolioProjects } from "@/constants/portfolio"

export function PortfolioWork() {
  return (
    <section
      id="work"
      tabIndex={-1}
      className="portfolio-work"
      aria-labelledby="work-heading"
    >
      <div className="portfolio-work-heading">
        <h2 id="work-heading">Selected work</h2>
        <a
          href={`${portfolioLinks.github}?tab=repositories`}
          className="portfolio-text-link"
        >
          More on GitHub <ArrowUpRight aria-hidden="true" size={17} />
        </a>
      </div>
      <div className="portfolio-projects">
        {portfolioProjects.map((project) => (
          <article key={project.id} className="portfolio-project">
            <a
              href={project.url}
              className={`project-media project-media-${project.id}`}
            >
              <Image
                src={project.screenshot.image}
                alt={project.screenshot.alt}
                sizes="(max-width: 820px) 85vw, (max-width: 1200px) 37vw, 485px"
                loading={project.id === "tourisla" ? "eager" : "lazy"}
              />
            </a>
            <div className="portfolio-project-copy">
              <h3>{project.title}</h3>
              <p className="portfolio-project-meta">{project.context}</p>
              <p className="portfolio-project-outcome">{project.outcome}</p>
              <p className="portfolio-project-role">{project.contribution}</p>
              <a href={project.url} className="portfolio-text-link">
                Visit {project.title}{" "}
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
