# App Router conventions

- Keep pages and layouts as Server Components by default. Put browser APIs and interactive state in focused Client Components.
- The `(hero-page)` route group serves `/`. Keep its page focused on composing sections from `components/sections/`. The root layout owns shared navigation, global styles, and the main landmark.
- For navigation changes, check the desktop links and the mobile drawer. Keep any hash links aligned with the IDs rendered on the destination page. Use links for navigation and buttons for actions.
