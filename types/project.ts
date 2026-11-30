import type { StaticImageData } from "next/image"

export interface PortfolioTechnologyGroup {
  title: string
  technologies: readonly string[]
}

export interface PortfolioProject {
  id: string
  title: string
  context: string
  outcome: string
  contribution: string
  technologies: readonly string[]
  url?: string
  screenshot?: {
    image: StaticImageData
    alt: string
  }
}
