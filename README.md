# Eagan Portfolio

React, Vite, GSAP + ScrollTrigger, Matter.js, plain CSS. Needs Node 22+.

    npm install
    npm run dev       # development
    npm run lint
    npm run build     # output in dist/
    npm run preview

## Customise
- Name, text, tool list, project links, email and socials: `src/config/portfolioData.js`. Replace every `YOUR_...` / `PLACEHOLDER` value and `your.email@example.com`.
- Artwork: `public/assets/` (logos in `public/assets/logos/`, file name = tool id).
- Styles: `src/styles/scene.css` (layout, scenes), `global.css` (contact section).

## Deploy
Vercel, Netlify or Cloudflare Pages: build command `npm run build`, output directory `dist`.

Logos: Devicon (MIT) and Simple Icons (CC0); trademarks belong to their owners.
