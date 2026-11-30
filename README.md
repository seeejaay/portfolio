# Next.js template

This is a Next.js template with shadcn/ui.

## CI and deployment

GitHub Actions runs `Verify portfolio` on pull requests and pushes to `master`. It
uses Node 24 and `npm ci`, then checks formatting, ESLint, generated Next.js
types, tests, and the production build. For pull requests that change the
application, dependencies, or runtime configuration, add a bullet under
`## [Unreleased]` in [CHANGELOG.md](CHANGELOG.md).

Once GitHub has reported the check, require `Verify portfolio` on `master` in
branch protection before enabling continuous deployment. If using Vercel,
connect the GitHub repository and confirm `master` as the production branch.
Vercel can then produce PR previews and deploy production after merges into
the protected branch. The CI workflow runs without deployment credentials.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```
