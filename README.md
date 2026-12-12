# Irvin Senwedi’s portfolio

Use Node.js 22.12 or newer in the 22.x series. Run `npm ci` and `npm run dev`, then open the local URL Vite prints.

## Edit content

- `src/data/experience.json` contains roles, duties, education and organisation logos.
- `src/data/projects.json` contains project names, problems, solutions and stacks. Keep each ID aligned with its article and copy marker in `index.html`. Screenshots and captions live in the article.
- `src/data/technologies.js` contains the hand coordinates, logo names and descriptions. Matching stack names connect projects to technology popups.
- `src/scripts/render-portfolio.mjs` generates the timeline and project copy during development and production builds. Browser interactions live in the other scripts. Styles live in `src/styles/`.
- `public/` holds the CV and static assets. Files in this directory are copied into production.

## Hand calibration

Visit `/?debug=1` and drag the fingertip logos. Copy the resulting coordinates into `src/data/technologies.js`. The canvas is 760 × 860. Use `/study.html` locally to compare poses.

## GitHub Pages

Use this folder as the repository root. Select GitHub Actions under Settings → Pages. Push to main or run Publish portfolio manually from Actions. The workflow installs locked dependencies, builds the portfolio and deploys dist. The study page is excluded from the Pages build.

Run `npm run build -- --mode pages` and `npm exec vite preview` to preview the production build locally.
