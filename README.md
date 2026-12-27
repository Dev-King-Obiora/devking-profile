# Dev King · Portfolio

Personal portfolio built with [Astro](https://astro.build), deployed to GitHub Pages.

## Run locally
    npm install
    npm run dev

## Build
    npm run build

## Configure
- Personal details, projects and skills: `src/config/site.ts`
- Contact: visitors chat with you on the Contact page, which opens WhatsApp or email with their message filled in.

## Deploy
Pushes to `main` build and deploy automatically via `.github/workflows/deploy.yml`.
In the repo settings, set **Pages → Source** to **GitHub Actions**.
