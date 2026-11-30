"use client"

import { ArrowUpRight, Menu } from "lucide-react"
import { useRef } from "react"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { portfolioSections } from "@/constants/portfolio"

export function MobilePortfolioNavigation() {
  const selectedSection = useRef<string | null>(null)

  return (
    <div className="portfolio-mobile-navigation">
      <Sheet>
        <SheetTrigger asChild>
          <button
            type="button"
            className="portfolio-menu-toggle"
            aria-label="Open navigation"
          >
            <Menu aria-hidden="true" size={23} />
          </button>
        </SheetTrigger>
        <SheetContent
          className="portfolio-menu-panel"
          aria-describedby={undefined}
          onCloseAutoFocus={(closeEvent) => {
            if (!selectedSection.current) return

            const destination = document.getElementById(selectedSection.current)
            selectedSection.current = null
            if (!destination) return

            closeEvent.preventDefault()
            destination.focus({ preventScroll: true })
          }}
        >
          <SheetTitle className="portfolio-menu-title">Menu</SheetTitle>
          <nav aria-label="Main navigation" className="portfolio-menu-links">
            {portfolioSections.map((section) => (
              <SheetClose asChild key={section.href}>
                <a
                  href={section.href}
                  onClick={(clickEvent) => {
                    if (
                      clickEvent.ctrlKey ||
                      clickEvent.metaKey ||
                      clickEvent.shiftKey ||
                      clickEvent.altKey
                    ) {
                      return
                    }

                    selectedSection.current = section.href.slice(2)
                  }}
                >
                  {section.label} <ArrowUpRight aria-hidden="true" size={20} />
                </a>
              </SheetClose>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  )
}
