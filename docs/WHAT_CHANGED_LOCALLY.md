# What changed locally

Branch: `feature/minds-upgrade` (HEAD matches origin). Open http://localhost:3000/.

## How to see it

1. Run `npm run dev` (starts API on 3001, app on 3000). The banner prints branch + commit + URL.
2. The footer shows `dev build <sha> on feature/minds-upgrade` (dev only).
3. Theme: first visit is now dark. If you previously chose a theme, clear `velora_theme_preference` in DevTools → Application → Local Storage to see the new default. Settings still lets you switch.

## Visible changes since main

- Home (`/home`): flagship hero is "Black holes" with an eight-level path; other fields marked "In development". Screenshot: `docs/screenshots/home-1280.png`.
- Learn (`/learn`): drills field → topic → sub-topic, one level per screen.
- Minds (`/minds`, `/minds/:slug`): browse shelf; chat shows "Historical reconstruction" label.
- Dictionary (`/dictionary`): unchanged content, new type.
- Sign up / Sign in (`/signup`, `/login`): no Phone tab; Google button only when enabled.
- Settings (`/me/settings`): dark default, theme persists.

## Screenshots

See `docs/screenshots/` (home at 360px and 1280px, dark and light).

## Not verified locally

- Minds streaming needs `ANTHROPIC_API_KEY` (absent).
- Hosted Supabase tables (mind_chats etc.) are not applied; history degrades to local cache.
