import { ArrowDown } from "lucide-react"
import Image from "next/image"
import { portfolioSections } from "@/constants/portfolio"
import runningPhoto from "@/public/resources/portfolio/carl-running.webp"

export function PortfolioHero() {
  return (
    <>
      <section className="portfolio-hero" aria-labelledby="hero-heading">
        <div className="portfolio-hero-copy">
          <h1 id="hero-heading">
            <span>Carl</span> <span>Malabanan</span>
          </h1>
          <p className="portfolio-identity">
            Runner &amp; full-stack developer
          </p>
          <p className="portfolio-intro">
            I build web applications from the interface to the database. Outside
            work, I run.
          </p>
        </div>
        <figure className="portfolio-race">
          <Image
            src={runningPhoto}
            alt="Carl smiling as he runs toward the camera at a nighttime road race"
            fill
            sizes="(max-width: 620px) 100vw, (max-width: 1340px) 44vw, 540px"
            preload
          />
          <figcaption>At a night race</figcaption>
        </figure>
      </section>
      <nav className="portfolio-index" aria-label="Explore the résumé">
        {portfolioSections.slice(0, 4).map((section) => (
          <a key={section.href} href={section.href}>
            {section.label}
            <ArrowDown aria-hidden="true" size={18} />
          </a>
        ))}
      </nav>
    </>
  )
}
