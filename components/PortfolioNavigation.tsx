import { ArrowUpRight } from "lucide-react"
import { MobilePortfolioNavigation } from "@/components/MobilePortfolioNavigation"
import { portfolioSections } from "@/constants/portfolio"

export function PortfolioNavigation() {
  return (
    <header id="top" className="portfolio-header">
      <div className="portfolio-container portfolio-header-inner">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Keep native fragment scrolling on the home page. */}
        <a href="/#top" className="portfolio-brand">
          <span className="portfolio-brand-mark" aria-hidden="true" />
          Carl Malabanan
        </a>
        <nav
          className="portfolio-desktop-navigation"
          aria-label="Main navigation"
        >
          {portfolioSections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="portfolio-nav-link"
            >
              {section.label}
              {section.label === "Contact" && (
                <ArrowUpRight aria-hidden="true" size={15} />
              )}
            </a>
          ))}
        </nav>
        <MobilePortfolioNavigation />
      </div>
    </header>
  )
}
