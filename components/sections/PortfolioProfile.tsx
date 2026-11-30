import { ArrowUpRight, Mail, MapPin } from "lucide-react"
import Image from "next/image"
import { portfolioEmailAddress, portfolioLinks } from "@/constants/portfolio"
import nightRacePhoto from "@/public/resources/portfolio/carl-night-race.webp"

export function PortfolioAbout() {
  return (
    <section
      id="running"
      tabIndex={-1}
      className="portfolio-running"
      aria-labelledby="running-heading"
    >
      <figure className="portfolio-running-photo">
        <Image
          src={nightRacePhoto}
          alt="Carl mid-stride on a road marked by cones at night"
          sizes="(max-width: 680px) 100vw, 45vw"
        />
      </figure>
      <div id="about" className="portfolio-running-copy">
        <h2 id="running-heading">Outside work, I run.</h2>
        <p>
          Running gives me time away from a screen and another way to spend my
          energy. It’s a part of my life I wanted to share here, alongside the
          things I build.
        </p>
        <p className="portfolio-location">
          <MapPin size={17} aria-hidden="true" /> Based in the Philippines
        </p>
      </div>
    </section>
  )
}

export function PortfolioContact() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      className="portfolio-contact"
      aria-labelledby="contact-heading"
    >
      <div className="portfolio-contact-panel">
        <div>
          <h2 id="contact-heading">Let’s talk.</h2>
          <p>Have a project in mind or a role you’d like to discuss?</p>
        </div>
        <div className="portfolio-contact-actions">
          <a href={portfolioLinks.linkedin} className="portfolio-button">
            LinkedIn <ArrowUpRight aria-hidden="true" size={19} />
          </a>
          <a
            href={portfolioLinks.github}
            className="portfolio-button portfolio-button-outline"
          >
            GitHub <ArrowUpRight aria-hidden="true" size={19} />
          </a>
          <a
            href={`mailto:${portfolioEmailAddress}`}
            className="portfolio-button portfolio-button-outline"
          >
            Email <Mail aria-hidden="true" size={19} />
          </a>
        </div>
      </div>
    </section>
  )
}
