import assert from "node:assert/strict"
import { execFileSync, spawnSync } from "node:child_process"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const checkerPath = fileURLToPath(
  new URL("../scripts/check-changelog.mjs", import.meta.url)
)

test("application changes need a new Unreleased entry", (context) => {
  const fixturePath = mkdtempSync(join(tmpdir(), "portfolio-changelog-"))
  context.after(() => rmSync(fixturePath, { recursive: true, force: true }))

  function runGit(...gitArgs) {
    return execFileSync("git", gitArgs, { cwd: fixturePath, encoding: "utf8" })
  }

  function makeCommit(message) {
    runGit("add", ".")
    runGit(
      "-c",
      "user.name=CI Test",
      "-c",
      "user.email=ci-test@example.invalid",
      "-c",
      "commit.gpgSign=false",
      "commit",
      "-qm",
      message
    )
    return runGit("rev-parse", "HEAD").trim()
  }

  function checkChangelog(baseCommit, headCommit) {
    return spawnSync(process.execPath, [checkerPath, baseCommit, headCommit], {
      cwd: fixturePath,
      encoding: "utf8",
    })
  }

  runGit("init", "-q")
  runGit("config", "core.autocrlf", "false")
  const changelogPath = join(fixturePath, "CHANGELOG.md")
  const initialChangelog =
    "# Changelog\n\n## [Unreleased]\n\n- Existing change\n"
  writeFileSync(changelogPath, initialChangelog)
  const originalCommit = makeCommit("Add changelog")

  writeFileSync(join(fixturePath, "README.md"), "# Portfolio\n")
  const docsCommit = makeCommit("Update documentation")
  assert.equal(checkChangelog(originalCommit, docsCommit).status, 0)

  mkdirSync(join(fixturePath, "app"))
  writeFileSync(join(fixturePath, "app", "page.tsx"), "// Application change\n")
  writeFileSync(
    changelogPath,
    initialChangelog + "\n## [0.0.1]\n\n- Old release\n"
  )
  const applicationCommit = makeCommit("Change application")
  const missingEntry = checkChangelog(originalCommit, applicationCommit)
  assert.equal(missingEntry.status, 1)
  assert.match(missingEntry.stderr, /Add a changelog bullet under/)

  writeFileSync(changelogPath, initialChangelog + "- New application change\n")
  const changelogCommit = makeCommit("Record application change")
  assert.equal(checkChangelog(originalCommit, changelogCommit).status, 0)
})
