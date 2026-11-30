# Nader Mohamed — Portfolio

Static HTML/CSS portfolio (plus a little vanilla JS for animations). No build step.

## Deploy to GitHub Pages
1. Create a repo, e.g. `nadermohamed98.github.io` (served at the root) or any name (served at `/<repo>/`).
2. Push this folder:
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/nadermohamed98/<repo>.git
   git push -u origin main
   ```
3. Repo → Settings → Pages → Source: "Deploy from a branch" → `main` / `(root)`.

## Structure
- `index.html` — all content
- `assets/css/style.css` — styles & animations
- `assets/js/main.js` — scroll reveals, counters, typing effect, mobile menu
- `assets/img/projects/*.webp` — live-site screenshots
- `assets/Nader_Mohamed_CV_2026.pdf` — downloadable CV
