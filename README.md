# Shun Iwase (`sh8.io`)

Static personal portfolio for Shun Iwase — built with plain HTML, CSS, and vanilla ES modules (zero build step, zero runtime dependencies) in the finalized **Precision Engineering** layout.

## Overview

- **Portfolio (`index.html`)**: Precision Engineering paper palette (`#F3F4F6` ground, `#111316` ink, `#D9411E` accent) with *Space Grotesk*, *Inter*, and *JetBrains Mono* typography.
  - **Selected Research Projects**: 6 featured works in reverse-chronological order (**UniFlow**, **VLA Foundry**, **RAIDEN**, **A Careful Examination of Large Behavior Models for Multitask Dexterous Manipulation**, **ZeroGrasp**, and **RelightableHands**) with verified author lists, viewport-gated looping MP4 demos with WebP posters, and a fullscreen Media Inspector lightbox.
  - **Publications & Background**: Filterable 14-work publication table (`ALL [14]`, `ROBOTICS [7]`, `3D VISION [7]`) plus Experience, Education (Carnegie Mellon University and Tokyo Institute of Technology), and Honors.
- **4 Preserved Research Project Pages**: Complete standalone academic project pages with figures, videos, presentation embeds, and 1-click BibTeX copy are served via hash routes:
  - `#/zerograsp` — ZeroGrasp (CVPR 2025)
  - `#/oct_mae` — OctMAE (ECCV 2024)
  - `#/relightable_hands` — RelightableHands (CVPR 2023)
  - `#/repose` — RePOSE (ICCV 2021)
- **Spam-Free Public Links Only**: Zero email addresses are published anywhere on the site; only verified public profiles (X, GitHub, Google Scholar, LinkedIn) are linked.
- **GitHub Pages Configuration**: Includes `CNAME` (`sh8.io`) for custom domain routing and `.nojekyll` to serve static files verbatim without Jekyll processing.

## Local Preview

Serve the folder over HTTP so ES modules and video range requests load cleanly:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## GitHub Pages Deployment (3 Steps)

1. **Extract & copy files**: Copy the contents of `sh8-github-pages/` (`index.html`, `CNAME`, `.nojekyll`, `css/`, `js/`, `assets/`, `README.md`) to the root of your GitHub Pages repository (e.g. `sh8/sh8.github.io`) and push to `main`.
2. **Enable GitHub Pages**: In the repository's **Settings → Pages**, set **Source** to **Deploy from a branch** (`main` / `/ (root)`).
3. **Verify custom domain & HTTPS**: Confirm **Custom domain** reads `sh8.io` (populated from `CNAME`) and enable **Enforce HTTPS** once DNS verification completes.

## Repository Structure

```text
sh8-github-pages/
├── index.html              # Precision Engineering portfolio & project route host
├── CNAME                   # Custom domain (sh8.io)
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
├── README.md               # Local preview & GitHub Pages deployment guide
├── css/
│   ├── engineering.css     # Precision Engineering layout & typography
│   └── projects.css        # Standalone research project page styles
├── js/
│   ├── data.js             # Site configuration & 14 verified publications
│   ├── engineering.js      # Demo videos, Media Inspector lightbox, filters
│   ├── projects-data.js    # Data for all 4 preserved research project pages
│   └── projects.js         # Hash router & standalone project page renderer
└── assets/
    └── web/                # Optimized MP4 demos, WebP posters, figures, portrait, og-card.png
        └── projects/       # Media for ZeroGrasp, OctMAE, RelightableHands, RePOSE
```
