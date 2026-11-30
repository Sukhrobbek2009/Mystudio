# Mystudio — Portfolio
Personal portfolio as a static site (HTML/CSS/JS, no build step), published with GitHub Pages from the `main` branch root.

## Run
- Preview locally: `python3 -m http.server 8000`, then open http://localhost:8000
- Deploy: push to `main`; GitHub Pages publishes it automatically.

## Files
- `index.html` is the entry page and stays at the repo root. Other pages also go at the root (e.g. `projects.html`).
- `css/` holds styles, `js/` holds scripts, and `assets/` holds images, icons and the CV PDF.

## Style
- Look is "Aurora Glass": background `#07080f` with blurred purple/blue glows, frosted-glass panels (20px radius), cyan `#7dd3fc` + violet `#c4b5fd` accents. *Sora* for headings, *Inter* for body text. All colours are CSS variables in `css/style.css`.
- Use semantic HTML, mobile-first CSS and plain JS (no frameworks). Every image needs `alt` text and should be under 300 KB.

## Never
- Never commit secrets, API keys, `.env` files or private contact data beyond what is meant to be public.
- Never use root-absolute paths (`/css/...`). The site is served from `/Mystudio/`, so use relative paths.
- Never add a server-side dependency or build step. GitHub Pages serves static files only.
