import { Plus } from "lucide-react"
import {
  portfolioCredentials,
  portfolioEducation,
  portfolioExperience,
} from "@/constants/resume"
import type { ResumeFinish, ResumeMonth } from "@/types/resume"

const dateFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

function DateRange({
  startDate,
  finishDate,
}: {
  startDate: ResumeMonth
  finishDate: ResumeFinish
}) {
  return (
    <span className="resume-dates">
      <time dateTime={startDate}>
        {dateFormat.format(new Date(startDate + "-01"))}
      </time>
      {" – "}
      {finishDate === "Present" ? (
        finishDate
      ) : (
        <time dateTime={finishDate}>
          {dateFormat.format(new Date(finishDate + "-01"))}
        </time>
      )}
    </span>
  )
}

export function PortfolioExperience() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="resume-section resume-experience"
      aria-labelledby="experience-heading"
    >
      <h2 id="experience-heading">Experience</h2>
      <div className="resume-entries">
        {portfolioExperience.map((experience) => (
          <details key={experience.organization} className="resume-entry">
            <summary>
              <span>
                <strong>{experience.role}</strong>
                <span className="resume-organization">
                  {experience.organization}
                </span>
              </span>
              <DateRange
                startDate={experience.start}
                finishDate={experience.finish}
              />
              <Plus className="resume-toggle" aria-hidden="true" size={20} />
            </summary>
            <ul>
              {experience.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  )
}

export function PortfolioEducation() {
  return (
    <section
      id="education"
      tabIndex={-1}
      className="resume-section"
      aria-labelledby="education-heading"
    >
      <h2 id="education-heading">Education</h2>
      <div className="resume-education">
        <div className="resume-degree">
          <div>
            <h3>{portfolioEducation.school}</h3>
            <p>{portfolioEducation.degree}</p>
            <p className="resume-organization">
              {portfolioEducation.specialization}
            </p>
          </div>
          <DateRange
            startDate={portfolioEducation.start}
            finishDate={portfolioEducation.finish}
          />
        </div>
        <h3>Certifications &amp; eligibility</h3>
        <ul className="resume-credentials">
          {portfolioCredentials.map((credential) => (
            <li key={credential}>{credential}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
