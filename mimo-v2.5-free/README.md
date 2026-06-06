# Space Clicker

A browser-based incremental clicker game with a dark space theme.

Click the planet to mine energy. Buy upgrades to increase your yield and unlock passive income generators.

## Features

- **Click Power Upgrades** — Drill Upgrade, Plasma Cutter, Quantum Extractor
- **Auto-Generators** — Solar Panel, Mining Drone, Orbital Station, Dyson Swarm
- **Milestone** — Fleet Expansion unlocks at 50K energy spent
- **Auto-Save** — Saves every 10 seconds and on page close
- **Number Formatting** — K, M, B, T abbreviations for large numbers
- **Spacebar Support** — Press Space to click
- **Reset** — Full reset option available

## Run Locally

No build step required. Open `index.html` in a browser or use a local server:

```bash
cd Game01
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to Settings → Pages
3. Set source to the branch containing `Game01/`
4. The game will be live at `https://<username>.github.io/<repo>/Game01/`
