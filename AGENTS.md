# AGENTS.md

Instructions for AI coding assistants working in this repository.

## Scope
Static personal website (HTML, CSS, vanilla JS) in Kazakh (`kk`), Russian (`ru`) and English (`en`), hosted on free InfinityFree (`htdocs`, HTTPS). Out of scope: backend, login/authentication, forms, analytics, paid services, remote scripts or fonts.

## Commands
- Serve: `python3 -m http.server 8000`
- Check: `node scripts/check-i18n.js` (must print `OK` before every commit)
- Find leftovers: `grep -rn "FILL IN\|TODO" .`

## Conventions
- All visible text lives in `js/i18n.js`, in all three languages, with identical keys. Never hard-code UI text in `app.js` or `index.html` (the English text in HTML is only a pre-render fallback).
- Build DOM with `textContent` / `createElement`. Do not use `innerHTML` with data.
- Render a URL only if it is `https://` and filled in (`safeUrl` in `app.js`).
- Semantic HTML, one `h1`, visible focus, contrast of at least 4.5:1, `prefers-reduced-motion` respected.
- No new dependencies without the owner's approval and a license note in README.md.
- Small commits with meaningful messages (`feat:`, `fix:`, `docs:`, `test:`).

## Privacy and accuracy rules
- Never invent projects, courses, grades, achievements or test results. Unknown facts stay as `[FILL IN: ...]` or hidden.
- Never publish home address, phone, ID numbers, grades, documents, passwords or keys.
- Machine translations must be reviewed by the owner before release.

## Acceptance criteria
See AC-01 to AC-08 in `README.md`. A change is done only when `check-i18n.js` passes and the three languages were checked on desktop and mobile widths.
