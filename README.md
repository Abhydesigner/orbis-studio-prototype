# Orbis Studio Prototype

A full multi-view frontend prototype inspired by [studio.orbismedia.ca/home](https://studio.orbismedia.ca/home), featuring a dark obsidian + neon-green (`#39ff6a`) design system and interactive AI creative studio workspaces.

## Included Views

- **Home (`#/home`)** — Floating 3-pill frosted glass header, hero showcase carousel (`Clonejutsu`, `Layers`, `Angle edit`, `Product ads`, `Templates`, `Storyboard`), New Models bento grid (`Muse Video 2`, `Seedance 2.6`, `Kling 4.5`, `Nano Banana 3`, etc.), Cinema Marquee banner, interactive Angle Edit card, Clonejutsu masonry, animated Edit Image demo, AI Avatars marquee, Video masonry, Make a Film hero banner, Real Estate tour card, and Pictures masonry.
- **Studio (`#/studio`)** — Image prompt dock, cinematography brief controls, model pricing, and preview generation grid.
- **Video & Angle Edit (`#/video`, `#/video/angle-edit`)** — Mode tabs, frame drop slots, prompt presets, live per-second cost estimator, and async queue simulation.
- **Templates (`#/templates`)** — Browse / Made / Saved / Edit image views, 15 category filters, and interactive region-edit preview.
- **Marketing / Brainstorm (`#/brainstorming`)** — Campaign & prompt brainstorming chat interface.
- **Film Beta (`#/filmmaking`)**, **Storyboard (`#/storyboarding`)**, **Timeline (`#/timeline`)**, **Audio (`#/audio`)**, **Assets / AI Avatars (`#/assets`)**, and **Canvas (`#/canvas`)** with draggable workflow nodes and live SVG wires.

## Tech Stack

- Vanilla HTML5, CSS3, and ES Modules (no build step required)
- Hash-based SPA routing for seamless static hosting on GitHub Pages
- Native `<dialog>` modals, scroll-snap carousel, multi-column masonry, and reduced-motion/pause controls

## Local Development

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
