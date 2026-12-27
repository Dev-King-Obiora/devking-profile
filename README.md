# Dev King · Portfolio

Personal portfolio built with [Astro](https://astro.build), deployed to GitHub Pages.

## Run locally
    npm install
    npm run dev

## Build
    npm run build

## Configure
- Personal details, projects and skills: `src/config/site.ts`
- Contact form: add your EmailJS public key, service ID and template ID in `src/config/site.ts`.
  Only the public key goes here. Never commit the private key.

## Deploy
Pushes to `main` build and deploy automatically via `.github/workflows/deploy.yml`.
In the repo settings, set **Pages → Source** to **GitHub Actions**.
