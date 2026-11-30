# Mystudio

Personal portfolio of **Sukhrobbek**, a Python developer. It's a static website with four pages (Home, Projects, About and Contact), styled with a dark "Aurora Glass" look: glowing gradients behind frosted-glass panels.

**Live site:** https://sukhrobbek2009.github.io/Mystudio/

## Projects featured

| Project | What it is | Live |
|---|---|---|
| Uzbek Rentals | A rental site for the Uzbek community in the USA: homes and cars from Uzbek hosts | [Open](https://sukhrobbek2009.github.io/homerental/) |
| BrainBlitz | A live quiz game: host a quiz and players join with a Game PIN | [Open](https://sukhrobbek2009.github.io/Brainblitz/) |
| CoinLab | A crypto trading simulator with real prices and $10,000 of practice money | [Open](https://sukhrobbek2009.github.io/Trader/) |

## Built with

- HTML, CSS and plain JavaScript, with no frameworks and no build step
- Fonts: [Sora](https://fonts.google.com/specimen/Sora) and [Inter](https://fonts.google.com/specimen/Inter)
- Hosted on GitHub Pages

## Run locally

```bash
git clone https://github.com/Sukhrobbek2009/Mystudio.git
cd Mystudio
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Project structure

```
index.html        Home
projects.html     Projects
about.html        About
contact.html      Contact
css/style.css     All styles (colors and spacing are CSS variables)
js/main.js        Mobile menu and footer year
assets/img/       Project screenshots
```

## Deploy

Push to `main`. GitHub Pages publishes the site from the root of the `main` branch. To set this up, go to **Settings → Pages → Deploy from a branch → main / (root)**.
