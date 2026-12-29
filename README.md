# Ansh Gujar — Creative Portfolio

A dark editorial poster-style personal portfolio showcasing **UI/UX Design**, **Web Development**, **AI/ML**, and **Full-Stack Python** work.

**Live Site:** https://ansh-portfolio-liart-iota.vercel.app

## Highlights
- **Editorial Poster Hero:** Full-width `PORTFOLIO` display wordmark layered behind a high-resolution portrait cutout, glowing crimson orb, rotating star stamp badge, handwritten signature, and key metrics.
- **Framed Bento Grid:**
  - **What I Do:** UI/UX Design, Web Design, AI & ML, and C++ / Python / Rust.
  - **My Process (`01–06`):** Interactive 6-step workflow from Discover to Deliver.
  - **Featured Work:** 2×2 project showcase with custom dark thumbnails, interactive project detail modals, and a filterable **View more projects** drawer.
  - **About Me & Tools I Use:** Bio, key strengths, Python / Figma / C++ / VS Code / Rust badges, quote block, and rotating wireframe globe.
- **Contact & QR Codes:** One-click email copy with toast notification, `mailto:` contact modal, and scannable SVG QR codes for LinkedIn & GitHub (generated automatically from `PROFILE_CONFIG`).
- **Responsive & Lightweight:** Pure HTML5, CSS3, and vanilla JavaScript — zero build step required.

## Tech Stack
- **HTML5** (semantic markup & accessible modals)
- **CSS3** (custom properties, container-query `cqi` hero proportions, CSS Grid, responsive breakpoints)
- **JavaScript (ES6+)** (modals, category filtering, scroll reveals, clipboard & QR rendering)
- **Deployed on:** Vercel

## Project Structure
```text
ansh-portfolio/
├── index.html          # Main semantic layout & modals
├── styles.css          # Editorial dark/crimson/cream theme & responsive rules
├── script.js           # PROFILE_CONFIG, project data, modals, QR codes & interactions
├── assets/
│   ├── ansh-portrait.png
│   ├── project-figma.jpg
│   ├── project-hospital.jpg
│   ├── project-student.jpg
│   └── project-webdev.jpg
└── README.md
```

## Run Locally
Double-click `index.html` or start a quick local server:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Customize Links & Projects
Update `PROFILE_CONFIG` and the `PROJECTS` array at the top of `script.js` to swap in your exact LinkedIn, GitHub, YouTube, email, or project links. The **Scan to Connect** QR codes update automatically.
