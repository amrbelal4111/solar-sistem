# ORBITA — Futuristic Solar System Explorer

Immersive React + WebGL experience featuring a complete animated Solar System, interactive planet selection, data atlas, comparison matrix and futuristic HUD.

## Stack

- React 19 + Vite
- Tailwind CSS 4
- React Three Fiber / Three.js
- Drei helpers
- Motion for React
- Postprocessing bloom and vignette
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Controls

- Drag: orbit camera
- Scroll: zoom
- Click a planet: open its intelligence panel
- Search icon or Ctrl/Cmd + K: command search
- Pause icon: pause orbital motion
- Velocity control: adjust simulation speed
- Atlas: browse all bodies
- Compare: compare any two planets

## Structure

```text
src/
  components/
    SolarScene.jsx
    Explorer.jsx
    Atlas.jsx
    Compare.jsx
    PlanetModal.jsx
    SearchCommand.jsx
    TopNav.jsx
    Hud.jsx
  data/
    planets.js
  App.jsx
  index.css
```

## Notes

Planet sizes, distances and orbital speeds are visually normalized for an explorable interface; they are not shown at one literal physical scale.
