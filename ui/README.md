# Proof-of-Attention UI Playground

This Vite + React app bundles three demo-ready interface concepts for the proof-of-attention messaging protocol. Use it to
switch between an inbox simulator, an analytics dashboard, and a narrative walkthrough while you pitch the system.

## Getting started

```bash
cd ui
npm install
npm run dev
```

The development server will expose the playground on <http://localhost:5173>. Switch concepts with the pill buttons at the top
of the page.

### Available UI concepts

1. **Stake-to-Speak Inbox Console** – simulate how different engagement buttons update escrow, timeline events, and talk-track tips.
2. **Engagement Meter Dashboard** – toggle analytics scenarios to update the gauge, event log, and reputation heatmap in sync.
3. **Narrative Walkthrough Carousel** – guide a pitch with step-by-step talk tracks, evidence callouts, and progress controls.

## Deploying to GitHub Pages

The project is configured with a relative build base so it can be hosted from a GitHub Pages sub-path without broken assets.
To deploy:

```bash
cd ui
npm install
npm run deploy
```

The `deploy` script builds the project and publishes the `dist/` folder to the `gh-pages` branch using `gh-pages`. Ensure that
GitHub Pages is configured to serve from that branch in your repository settings.

If you prefer a manual deploy, run `npm run build` and upload the generated `dist/` directory to your preferred static host.

## Useful scripts

- `npm run dev` – start the Vite development server.
- `npm run build` – produce the static build in `dist/`.
- `npm run preview` – preview the production build locally.
- `npm run deploy` – build and push the site to GitHub Pages.
