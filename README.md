# Realistic Game Studio — Prototype

A small public starter repository for an independent game-development project focused on realistic 3D experiences.

## Project goal
Build original games with detailed environments, believable movement, immersive sound, responsive controls, and polished gameplay. The initial focus is on browser-based prototypes that can be tested and improved quickly.

## Current prototype
This repository includes a simple interactive 3D environment built with Three.js:
- A lit 3D test scene with a ground plane and placeholder buildings
- First-person-style movement using **WASD** or arrow keys
- Mouse movement to look around (click the scene first)
- A basic project structure that can be extended into simulation, horror, or sports games

This is an early prototype, not a finished commercial game.

## Run locally
Because the project uses JavaScript modules, serve the folder with a local web server. For example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Controls
- `W`, `A`, `S`, `D` or arrow keys: move
- Click the scene, then move the mouse: look around
- `Esc`: release the mouse

## Roadmap
- [ ] Replace placeholder geometry with original 3D assets
- [ ] Add character models and animation
- [ ] Add collision detection and interaction
- [ ] Add realistic vehicle and environmental physics
- [ ] Add sound design and accessibility settings
- [ ] Optimize for desktop and mobile browsers

## Technology
- HTML
- CSS
- JavaScript
- Three.js

## Project status
Early-stage independent prototype. Contributions, suggestions, and constructive feedback are welcome.

## License
MIT — see [LICENSE](LICENSE).
