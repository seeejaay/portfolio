import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { cn } from "@/lib/utils"
import { Analytics } from "@vercel/analytics/next"
import { PortfolioFooter } from "@/components/PortfolioFooter"
import { PortfolioNavigation } from "@/components/PortfolioNavigation"

const displayFont = localFont({
  src: "../public/fonts/Montserrat-Latin.woff2",
  variable: "--font-display",
  weight: "100 900",
})

const bodyFont = localFont({
  src: "../public/fonts/SourceSans3-Latin.woff2",
  variable: "--font-body",
  weight: "200 900",
})

export const metadata: Metadata = {
  title: "Carl Malabanan — Runner & Full-Stack Developer",
  description:
    "The interactive résumé of Carl Malabanan, a runner and full-stack developer based in the Philippines.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(displayFont.variable, bodyFont.variable, "antialiased")}
    >
      <body>
        <a className="skip-navigation" href="#content">
          Skip to content
        </a>
        <PortfolioNavigation />
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <PortfolioFooter />
        <Analytics />
      </body>
    </html>
  )
}
