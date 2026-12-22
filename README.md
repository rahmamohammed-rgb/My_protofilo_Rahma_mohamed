# Rahma Mohamed | Portfolio

React + Vite portfolio (dark space theme, English / Arabic with RTL, light / dark).

## Run locally
    npm install
    npm run dev

## Build
    npm run build

## Deploy (GitHub Pages)
The site is published at https://rahmamohammed-rgb.github.io/My_protofilo_Rahma_mohamed/
- In the repo: Settings > Pages > Source: **GitHub Actions** (one time).
- Every `git push` to `main` builds and publishes the site automatically (see `.github/workflows/deploy.yml`).
- If the repo name ever changes, change `base` in `vite.config.js` to match.

## Edit content
- All text, projects, skills, services and links: `src/data.js` (text as a string or `{ en, ar }`).
- Interface text (headings, buttons): `src/ui.js`.
- Images: `public/images/`. CV: `public/Rahma_Mohamed_CV.pdf` (and `public/cv-preview.jpg` for the preview).
