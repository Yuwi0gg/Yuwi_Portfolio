# Yuwantha Rashmika Portfolio — V4 iPhone Display Fix

This update fixes stacked/overlapping project cards in iPhone Safari. Desktop retains the 3D wheel. Mobile uses a smoothly animated depth-styled carousel with readable individual cards, swipe gestures, arrow controls, and automatic rotation. All previous scroll animations and the mini-game are retained.

## Deploy via your existing Cloudflare GitHub integration

1. Extract this ZIP.
2. Replace the matching files in your GitHub portfolio repository (`index.html`, `styles.css`, `script.js`, `data.js`, `assets` if needed). Ensure `index.html` is at the repository root.
3. Commit to the branch connected to your Cloudflare Worker (often `main`). Cloudflare will automatically deploy the commit.
4. Open the new `workers.dev` URL in a private browser tab to bypass old cached assets.

There is no build command or framework requirement for these plain static files.

If you maintain a `wrangler.toml` or `wrangler.jsonc` in GitHub, leave it in place and preserve your Worker configuration.
