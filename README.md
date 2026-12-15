# Yuwantha Rashmika · Software, IT & Automation

[Portfolio](https://yuwi.netlify.app) · [GitHub](https://github.com/Yuwi0gg) · [LinkedIn](https://www.linkedin.com/in/yuwantha-rashmika/)

I’m a software developer based in Colombo, Sri Lanka. I build web applications and automate everyday tasks with Python. This portfolio brings together five projects, from a Discord bot that runs on my own GPU to a vehicle tracker that sends alerts through Telegram.

## Explore the code

- [Page structure and content](index.html) · Start here for the navigation, project sections and contact links.
- [Project viewer and résumé menu](app.js) · Follow the screenshot captions, zoom controls and PDF downloads.
- [Motion effects](motion.js) · See how scrolling and pointer movement drive the project scenes and signature.
- [Responsive layout](style.css) · Review the small-screen layouts alongside the [motion styles](motion.css).

## Selected work

| Project | What it does |
| --- | --- |
| [FrameBot](work/framebot.jpg) | Turns Discord prompts into images using Stable Diffusion and PyTorch on an RTX 2080. |
| [MotorScout LK](work/scout.jpg) | Tracks vehicle listings, stores price history in SQLite and sends matching listings to Telegram. |
| [MotorFlow](work/automation.jpg) | Helps dealers prepare ads, export photos and track follow-ups. Dealers publish the ads manually. |
| [MediFind LK](work/med.png) | Lets users send medicine enquiries to multiple pharmacies and review replies in one dashboard. |
| [VentureLink](work/venture.jpg) | Connects Sri Lankan founders and investors through listings, proposals and direct messages. |

Scroll through the synchronized project views, select a panel to open a walkthrough, then use the two step buttons or Zoom. These are read-only exports of the HTML interfaces, with a source excerpt and a real dashboard capture for FrameBot. The walkthroughs simulate navigation without contacting project backends. VentureLink uses its original external image URLs. For a working example, [run MediFind LK locally](https://github.com/Yuwi0gg/MedFindlk#local-demo) and [follow a sample request](https://github.com/Yuwi0gg/MedFindlk#sample-request). MotorFlow and MediFind use demo data, and VentureLink shows the website prototype. The applications run separately from this portfolio.

## About the site

Version 7 uses HTML, CSS and vanilla JavaScript. The site includes a project reel, scroll-driven transitions, a screenshot viewer with zoom, optional sound and four downloadable résumés. It respects the browser’s reduced-motion preference.

The dotted YUWANTHA signature reacts to the mouse. Sound starts enabled and waits for interaction. Use the header sound button to mute clicks, section tones and reel notes. The browser remembers your choice when local storage is available.

## Run locally

Clone this repository or [download and extract the source ZIP](https://github.com/Yuwi0gg/Yuwi_Portfolio/archive/refs/heads/main.zip) and open a terminal in the folder containing `index.html`. The site requires no package installation, build step or API keys.

On Windows with the Python launcher installed, run

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

On macOS or Linux, run

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). Press Ctrl+C in the terminal to stop the server.

## Update the portfolio

| File | What to edit |
| --- | --- |
| `index.html` | Introduction, skills, education, contact links and page metadata |
| `app.js` | Project descriptions, screenshot captions, reel, zoom controls and résumé links |
| `showcase.js` and `screens.js` | Scroll and tap controls, sandboxed demo templates and styles |
| `motion.js` and `motion.css` | Scroll-controlled project scenes, service previews, pointer coordinates and particle signature |
| `style.css` | Typography, colors, layout, responsive styles and motion |
| `work/` | Project screenshots |
| `portrait.png` and `about.png` | Hero and About portraits |

Keep the `work` and `captions` arrays in the same order. If you add or reorder projects, check the project count and the MotorFlow overview button in `app.js`. Both currently depend on the original five-project lineup.

## Deploy to Netlify

For manual deployment, upload the extracted folder containing `index.html` and all its assets. For a Git-connected deployment, leave the build command empty and use `.` as the publish directory if `index.html` is at the repository root.

Before publishing, check the screenshots and résumé PDFs for details you want to keep private. Test the reel, screenshot zoom, mobile navigation and all four PDF downloads on the deployed site.

## Credits

The motion and visual direction were inspired by [Diego Gomes](https://diegogomes.nl/). The bundled Inter and DM Mono fonts include their licenses in `inter-LICENSE.txt` and `dm-mono-LICENSE.txt`.

