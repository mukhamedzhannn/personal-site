# Personal website – Mukhamejan Kystaubekov

Static, three-language (Kazakh, Russian, English) personal website for **TSIS #01 – Vibe-Coded Personal Website** (Software Engineering, KBTU).
No framework, no build step, no backend, no login, no forms, no third-party requests.

- Live URL: `[FILL IN: https://<your-subdomain>.freedev.app]`
- Vibe-coding / AI tools used: `Bolt.new, Claude Sonnet 5.5`
- License: your own content and code; no third-party components are bundled. System fonts only.

## Structure

```
index.html          semantic page, section containers, language buttons
styles/main.css     responsive layout, CSS variables, focus styles, reduced motion
js/i18n.js          SITE (links, school, urls) + I18N (kk / ru / en text and metadata)
js/app.js           language switching, rendering, mobile menu, safe-link helpers
scripts/check-i18n.js  automated translation/key consistency check
README.md, AGENTS.md
```

## Run locally

```bash
python3 -m http.server 8000      # then open http://localhost:8000
node scripts/check-i18n.js       # key parity kk/ru/en + HTML keys + unfilled data
```

Test other languages directly: `?lang=kk`, `?lang=ru`, `?lang=en`.

## Customize

1. Edit `window.SITE` at the top of `js/i18n.js`: school, project URLs, public profile links. Anything empty, non-`https://` or still containing `[FILL IN` is hidden automatically.
2. Edit text only in `js/i18n.js`, in all three languages at once.
3. Before deploying: `grep -rn "FILL IN" .` should only match this README and `js/i18n.js` placeholders you have intentionally left hidden.

## Deploy (InfinityFree)

Upload the contents of this folder (not the folder itself) into `htdocs/` via File Manager or FTP. Open the `https://` URL and test every language.

## Acceptance criteria

- AC-01 The site opens over HTTPS with no broken links or missing assets.
- AC-02 `KK | RU | EN` is visible on every screen size and switching does not lose the reader's place.
- AC-03 `<html lang>`, `<title>` and the meta description change with the language.
- AC-04 No untranslated text or `[FILL IN` text is visible in any language.
- AC-05 Layout works at 360 px and at desktop width without horizontal scrolling.
- AC-06 Everything is reachable by keyboard with visible focus; reduced motion is respected.
- AC-07 No private data (address, phone, IDs, grades, documents) is published.
- AC-08 Unsafe or empty URLs are never rendered.
