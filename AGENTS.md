<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Project layout

- The repository root is the npm project for the Next.js 16 App Router portfolio. It uses React 19, strict TypeScript, Tailwind CSS 4, and shadcn/ui with Radix primitives.
- `app/` owns routes, metadata, and global styles. Find page sections and cards in `components/`, shared primitives in `components/ui/`, typed content in `constants/` and `types/`, client hooks in `hooks/`, pure helpers in `lib/`, and static assets in `public/`. Use the `@/` import alias and follow `.prettierrc` for TypeScript formatting.
- **Feature starting point.** `app/layout.tsx` mounts `components/Navigation.tsx` around the page. Navigation reads the current pathname, renders desktop links from `constants/navigation.ts`, and passes the pathname to `components/MobileNavigation.tsx`. Both link lists use the same constants. Verify pathname highlighting and drawer behavior in the browser.

## Commands and PR checks

Use npm from the repository root with Node 24 for local checks. On Windows, run the commands directly in PowerShell. The project uses `package-lock.json`.

- `npm install` installs dependencies. `npm run dev` serves the portfolio at `http://localhost:3000` by default.
- The [CI workflow](.github/workflows/ci.yml) runs on PRs and pushes to `master`. Run `npm run format:check`, `npm run lint`, `npm run typecheck`, and `npm test` before submitting application changes. Run `npm run build` when changes affect compilation or production rendering. Report zero discovered tests explicitly.
- Use at least six characters for function names, local variables, and parameters. Keep Next.js route-handler exports and public prop keys compatible with their callers. Run `npm run format` to apply Prettier.
- Add a bullet under `## [Unreleased]` in `CHANGELOG.md` for PRs touching application code, assets, dependencies, or Next.js/PostCSS configuration. CI checks the PR diff for a new entry.
- Review the diff for debug output and secrets. Update `.env.example` when introducing environment variables. Keep existing changes intact. Never force-push, run `git reset --hard`, or target production databases with migrations.

## Feature workflow

1. Identify acceptance criteria and the closest implementation and test. Define TypeScript contracts in `types/` first when changing data models or endpoints.
2. Handle small, clear changes directly. Consult [portfolio_orchestrator](.codex/agents/portfolio-orchestrator.toml) for task routing and delegate only when the session permits it. Keep UI, server, and test assignments distinct where their scopes differ, with one owner per edited file.
3. Make the change and run focused checks. For new UI, use `frontend-design` when discovered and reuse existing design tokens and primitives. For UI review, use `portfolio-ui-review` and apply `web-design-guidelines` when discovered.
4. Verify the behavior through its caller and follow the PR checks above. Keep database queries in server code. If a frontend consumes a changed endpoint, review the API contract and its affected consumers.
5. Review the final diff and report checks, outcomes, and anything unverified. The lead owns integration and final verification.

## Graphify

- For `/graphify`, follow the installed skill first. For known, bounded edits, start with the closest source and test. For unfamiliar cross-file relationships, start with `graphify query "<question>"` when `graphify-out/graph.json` exists. Include this guidance in explorer prompts and verify graph findings against source.
- Use `graphify path` or `graphify explain` for focused follow-ups. Prefer the wiki index for broad navigation when it exists. Use the full report for architecture review or when scoped queries lack context. If the graph is stale, the user opts out, or the CLI fails, continue with focused source reads. The skill's read-only graph traversal can help if the graph is still usable.
- After changing application code, refresh an existing graph with `graphify update .` when the CLI is available. Dirty outputs and full rewrites of the existing graph are expected after updates.
