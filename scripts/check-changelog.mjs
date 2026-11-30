import { execFileSync } from "node:child_process"

const [baseRef, headRef] = process.argv.slice(2)

if (!baseRef || !headRef) {
  console.error("Usage: npm run changelog:check -- <base-ref> <head-ref>")
  process.exit(1)
}

function gitOutput(...gitArgs) {
  return execFileSync("git", gitArgs, { encoding: "utf8" })
}

function unreleasedEntries(revision) {
  const changelogPath = "CHANGELOG.md"
  if (!gitOutput("ls-tree", "--name-only", revision, "--", changelogPath)) {
    return []
  }

  const changelog = gitOutput("show", `${revision}:${changelogPath}`)
  const unreleased = changelog
    .split(/^## /m)
    .find((sectionText) => /^\[Unreleased\][ \t]*\r?\n/.test(sectionText))

  return unreleased?.match(/^[-*] \S.*$/gm) ?? []
}

const baseCommit = gitOutput("merge-base", "--", baseRef, headRef).trim()
const headCommit = gitOutput(
  "rev-parse",
  "--verify",
  "--end-of-options",
  `${headRef}^{commit}`
).trim()
const changedPaths = gitOutput(
  "diff",
  "--name-only",
  "--no-renames",
  "-z",
  baseCommit,
  headCommit,
  "--"
).split("\0")

const changesApplication = changedPaths.some(
  (filePath) =>
    /^(?:app|components|constants|hooks|lib|public|types)\//.test(filePath) &&
    !/(?:^|\/)(?:AGENTS(?:\.override)?\.md|\.gitkeep)$/.test(filePath)
)
const changesRuntimeConfig = changedPaths.some((filePath) =>
  /^(?:package(?:-lock)?\.json|(?:next|postcss)\.config\.[cm]?[jt]s)$/.test(
    filePath
  )
)

if (changesApplication || changesRuntimeConfig) {
  const priorEntries = new Set(unreleasedEntries(baseCommit))
  const hasNewEntry = unreleasedEntries(headCommit).some(
    (entryText) => !priorEntries.has(entryText)
  )

  if (!hasNewEntry) {
    console.error(
      "Add a changelog bullet under ## [Unreleased] in CHANGELOG.md."
    )
    process.exitCode = 1
  }
}
