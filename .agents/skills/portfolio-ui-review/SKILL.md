---
name: portfolio-ui-review
description: Verify the portfolio's section links, desktop rail, mobile navigation, and responsive UI in the running Next.js app. Use when implementing or reviewing a visible or interactive portfolio change.
---

# Portfolio UI review

1. Trace the change through the route and shared layout. For a navigation
   change, check the rendered section IDs against `constants/navigation.ts`
   and follow the active section from the hook to the desktop and mobile
   links. Apply `web-design-guidelines` if discovered.
2. Use an existing preview or run `npm run dev` from the repository root.
   Open the URL reported by Next.js with the session's available browser. Use
   the repository's browser suite if one is configured. When running a
   read-only review, keep the source untouched and report findings to the
   owner.
3. For layout or navigation changes, test a narrow viewport such as 390 px
   and a wide one such as 1440 px. Check clipping and horizontal overflow.
   For changes near the rail-to-header switch, check both sides of the
   1023 px breakpoint in `app/globals.css`.
4. Check that links navigate and buttons perform actions. Use Tab and
   Shift+Tab to check focus order and visibility. For the mobile drawer,
   open it from the keyboard, reach its links, and check Escape and focus
   return. For hash navigation, check the destination and the displayed
   current section after following a link and scrolling.
5. Report viewport sizes, browser interactions, and reproducible findings
   with source locations. If browser access is unavailable, inspect the
   relevant markup and styles and mark runtime interactions and layout
   unverified. Stop any preview server you started after verification.
