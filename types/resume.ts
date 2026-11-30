export type ResumeMonth = `${number}-${number}`

export type ResumeFinish = ResumeMonth | "Present"

export interface PortfolioExperience {
  organization: string
  role: string
  start: ResumeMonth
  finish: ResumeFinish
  highlights: readonly string[]
}
