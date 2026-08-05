# Todo App

A minimal client-side todo list.

## Stack

- Plain HTML, CSS, and JavaScript — no framework (no React, no Next.js, etc.)
- No build step, no bundler, no transpiler, no package.json
- No backend — this is a static site
- All data is stored in the browser via `localStorage` (see `STORAGE_KEY` in `app.js`)
- Deployed to GitHub Pages

## Files

- `index.html` — page structure and markup
- `style.css` — all styling
- `app.js` — all application logic (render, add/toggle/delete todos, localStorage persistence)

## Conventions

- Keep it dependency-free. Do not introduce npm, a bundler, or any framework.
- Do not add a backend or external API calls — data lives only in `localStorage` on the user's device.
- Since there's no build step, changes to `index.html`, `style.css`, or `app.js` are live immediately — just open `index.html` in a browser to test.

## Deployment

Served directly from GitHub Pages off this repo. No CI/build pipeline — pushing to the deployed branch is the deployment.
