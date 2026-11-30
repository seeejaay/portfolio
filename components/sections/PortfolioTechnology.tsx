"use client"

import { Tabs } from "radix-ui"
import type {
  PortfolioProject,
  PortfolioTechnologyGroup,
} from "@/types/project"

interface PortfolioTechnologyProps {
  groups: readonly PortfolioTechnologyGroup[]
  projects: readonly Pick<PortfolioProject, "id" | "title" | "technologies">[]
}

export function PortfolioTechnology({
  groups,
  projects,
}: PortfolioTechnologyProps) {
  const technologyViews = [
    { id: "all-technologies", title: "All technologies", groups },
    ...projects.map((project) => {
      const technologySet = new Set(project.technologies)

      return {
        id: project.id,
        title: project.title,
        groups: groups
          .map((groupEntry) => ({
            ...groupEntry,
            technologies: groupEntry.technologies.filter((technology) =>
              technologySet.has(technology)
            ),
          }))
          .filter((groupEntry) => groupEntry.technologies.length > 0),
      }
    }),
  ]

  return (
    <section
      id="technologies"
      tabIndex={-1}
      className="resume-section portfolio-technologies"
      aria-labelledby="technologies-heading"
    >
      <h2 id="technologies-heading">Technologies</h2>
      <div>
        <Tabs.Root defaultValue="all-technologies" activationMode="manual">
          <Tabs.List aria-label="Technology views" className="technology-tabs">
            {technologyViews.map((technologyView) => (
              <Tabs.Trigger key={technologyView.id} value={technologyView.id}>
                {technologyView.title}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {technologyViews.map((technologyView) => (
            <Tabs.Content
              key={technologyView.id}
              value={technologyView.id}
              className="technology-panel"
            >
              {technologyView.groups.length ? (
                <dl className="technology-columns">
                  {technologyView.groups.map((groupEntry) => (
                    <div key={groupEntry.title}>
                      <dt>{groupEntry.title}</dt>
                      <dd>
                        <ul role="list">
                          {groupEntry.technologies.map((technology) => (
                            <li key={technology} translate="no">
                              {technology}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>Technology details for this project are unavailable.</p>
              )}
            </Tabs.Content>
          ))}
        </Tabs.Root>
        <div className="portfolio-learning">
          <h3>What I’m learning</h3>
          <p>
            I’m currently learning DevOps and agentic development. I plan to
            explore AI engineering next.
          </p>
        </div>
      </div>
    </section>
  )
}
