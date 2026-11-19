# Yuwantha Rashmika — The Lab (V3 Mobile Motion Edition)

Responsive static portfolio. Includes the original project content and Spark Catcher mini-game. Słoneczna Lanka is not included.

## Run locally

Open `index.html` in Chrome, Edge or Safari. Or run `python -m http.server 8000` inside this folder and visit `http://localhost:8000`. There is no framework install or build step.

## Publish to Netlify

1. Extract the ZIP. Upload the **contents of this folder** (including `index.html`, `styles.css`, `script.js`, `data.js`, `assets/`, and `netlify.toml`) using Netlify's manual Deploy section, or drag the complete folder to Netlify Drop.
2. If you already have a site, upload a **new deploy to the same site** under Deploys rather than creating a different site.
3. Open the live site, then refresh it on your phone. If you see an old version, close that tab, reopen the live URL in a private tab and verify V3 files uploaded successfully.
4. The top part of the page has a **MOTION: ON/OFF** button. It defaults to on except when the device requests Reduced Motion. Press it to opt into animation when the device's accessibility preference is Reduce Motion. It saves the choice.

## What's new in V3

- The project wheel is now a real 3D auto-rotating carousel on phones and desktops; drag with your mouse or **swipe horizontally with your finger**, tap a front project to open its details. Vertical phone scrolling remains available.
- Section headings, details, education timeline entries, skill cards and contact elements animate as they enter the viewport on both phone and desktop.
- Scroll-progress indicator, gentle hero parallax, mobile identity-card movement and mobile-optimized animation frames.
- Motion toggle for accessibility and manual preference override.
- Fixed assets with `?v=3.1` version strings to reduce stale browser caches; `netlify.toml` config for index cache behavior.

## Customize

- `data.js`: projects and links.
- `index.html`: text, sections and navigation.
- `styles.css`: colors, layout and animations.
- `script.js`: 3D carousel, scrolling effects, game, command menu and theme/motion controls.

Use the résumé PDF under assets only if you intend to publish its contact information.
