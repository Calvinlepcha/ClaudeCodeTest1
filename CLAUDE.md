# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Two standalone front-end projects with no build tools, no dependencies, and no package manager. Everything runs by opening HTML files directly in a browser.

## Running

Open `index.html` in a browser — no server needed. For example: `open index.html`

## Architecture

### Pixel Blaster (`index.html`)
A self-contained 2D top-down shooter game using HTML5 Canvas. All code (~740 lines) is in a single `<script>` tag inside `index.html`.

Key architecture:
- **Game loop**: `requestAnimationFrame` with fixed-timestep accumulator (60Hz tick rate, `TICK = 1/60`)
- **State machine**: `State.MENU | PLAYING | WAVE_INTRO | GAME_OVER` — `update()` and `render()` branch on current state
- **Entities**: Plain object literals in flat arrays (`bullets`, `enemies`, `particles`) — no classes
- **Sprites**: 2D arrays of palette color indices (8x8, 10x10 grids), rendered via `drawSprite()` which draws scaled `fillRect` per pixel
- **Collision**: Circle-circle distance checks in `updateCollisions()`
- **Audio**: Procedural sounds via Web Audio API oscillators in `playSound()` (types: shoot, hit, explosion, playerHit, waveComplete)
- **Wave system**: `startNextWave()` increments wave count, sets `enemiesToSpawn = 3 + wave * 2`, enemies spawn staggered from screen edges

Enemy types (0=Grunt, 1=Dasher, 2=Tank) are differentiated by properties looked up from arrays indexed by type number. Dashers have a telegraph→dash state machine within `updateEnemies()`. Tanks appear at wave 5+, Dashers at wave 3+.

### Landing Page (`landing.html` + `styles.css` + `script.js`)
A separate dark-themed landing page with a glassmorphism card and 3D parallax mouse effect. Uses Google Fonts (Inter). The "Play Now" buttons link to `index.html`.

## Conventions
- No external assets — all sprites and sounds are generated programmatically
- Color palette defined in `PALETTE` array (13 colors, index 0 = transparent)
- Canvas is fixed 960x640, coordinate system matches pixel space
- Input tracked in persistent `keys` and `mouse` objects (not single-event callbacks)
- Menu/game-over transitions use click handler on canvas; audio context initialized on first user click (`ensureAudio()`)

## Workflow
- Commit work to Git regularly with clean, descriptive commit messages so progress is never lost
- Push commits to GitHub frequently to keep the remote up to date
