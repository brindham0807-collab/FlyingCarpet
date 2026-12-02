# Flying Carpet (G0437)

- **Game Name:** Flying Carpet
- **Game ID:** G0437
- **Genre:** Fantasy Adventure (2D HTML5 Canvas Obstacle Course)
- **Levels:** 5

## Levels Overview
1. **Cloud Meadow** — Beginner floating islands, stars, pressure plate lift, and exit portal.
2. **Windy Sky Bridges** — Narrow stone bridges, wind currents, updrafts, and hidden cloud path.
3. **Crystal Caverns** — Crystal Energy, **Crystal Boost**, timed & twin-switch gates, and crystal zones.
4. **Storm Kingdom** — Telegraphed storm gusts, lightning strike zones, **Storm Shield**, and castle gates.
5. **The Sky Palace** — Golden palace finale combining all flying powers, hazards, and victory ending.

## How to Play
- **Arrow Keys** or **WASD**: Fly the magical carpet in any direction
- **Shift**: Activate **Crystal Boost** speed surge (Levels 3 & 5)
- **Space** or **E**: Activate **Storm Shield** protection (Levels 4 & 5)
- **Escape**: Pause / Resume game
- **F3**: Toggle collision & velocity debug overlay
- **Enter**: Dismiss level intro / navigate menus with Arrow keys

Collect the required **Magical Stars** in each level to unlock the **Exit Portal**, gather **Coins** and open **Treasure Chests**, trigger **Switches & Pressure Plates** to open gates and secret paths, and touch **Checkpoints** to save your respawn point.

## How to Run
### Option 1 — Direct Offline Play (Recommended)
Double-click `index.html` to open it directly in any modern browser (Chrome, Edge, Firefox, Safari). No server, build tool, or internet connection is required.

### Option 2 — Local HTTP Server (Optional)
```powershell
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

## Project Files
- `index.html` — Game container, HTML5 Canvas, HUD, and menu overlays
- `style.css` — Fantasy UI theme, responsive layouts, and animations
- `game.js` — Main `requestAnimationFrame` loop, state machine, and orchestration
- `js/constants.js` — Game states, physics tuning, level metadata, and 10 achievements
- `js/save.js` — `localStorage` persistence (`fc_g0437_save_v1`) with safe recovery & reset
- `js/audio.js` — Procedural Web Audio API 5-level music & sound effects
- `js/achievements.js` — Achievement tracking and unlock evaluator
- `js/input.js` — Keyboard controls and scroll prevention
- `js/physics.js` — Substepped movement, boundaries, and AABB/circle collision resolution
- `js/world.js` — Scrolling camera, 5-level themes, parallax scenery, and particle pool
- `js/entities.js` — Stars, coins, treasure chests, energy pickups, checkpoints, and exit portals
- `js/puzzles.js` — Switches, pressure plates, timed/twin-switch gates, and hidden paths
- `js/obstacles.js` — Stationary, moving, rotating, falling, timed, turret, wind, and lightning systems
- `js/levels.js` — Complete level layouts for Levels 1–5
- `js/player.js` — Animated flying carpet, Crystal Boost, Storm Shield, and checkpoint respawn
- `js/hud.js` — Gameplay HUD, notices, intro/tutorial banners, and debug overlay
- `js/ui.js` — Main Menu, Level Select, Achievements, Settings, Pause, Level Complete, Game Over, Victory
