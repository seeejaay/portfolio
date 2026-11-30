import { ArrowUp } from "lucide-react"
import { portfolioSections } from "@/constants/portfolio"

export function PortfolioFooter() {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-container">
        <div className="portfolio-footer-main">
          <div>
            <p className="portfolio-footer-name">Carl Malabanan</p>
            <p className="portfolio-footer-role">
              Runner &amp; full-stack developer
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="portfolio-footer-links" role="list">
              {portfolioSections.map((section) => (
                <li key={section.href}>
                  <a href={section.href}>{section.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="portfolio-footer-bottom">
          <small>© {new Date().getUTCFullYear()} Carl Malabanan</small>
          <a className="portfolio-footer-top" href="#top">
            Back to top <ArrowUp aria-hidden="true" size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}
