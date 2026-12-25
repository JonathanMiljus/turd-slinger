# The Turd Slinger: guide for coding agents (Codex, Claude, others)

Phone-first landscape web game. Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies.
Run: `python3 -m http.server` in this folder, open http://localhost:8000. Hosting is copying the folder.

## Read only what the task needs
| Task | Open |
|---|---|
| Jump, speed, HP, spell cost, music loop points | `js/config.js` |
| Rooms, ledges, enemies, cats, secrets, dialogue, hints | `js/level1.js` (all data, coordinates in tiles) |
| Hero moves, spell damage, the Reckoning | `js/hero.js` |
| Super attacks, spell evolution | `js/supers.js` (thresholds in `js/config.js`) |
| Common enemies and their projectiles | `js/foes.js` |
| Frankula and Dracenstein | `js/bosses.js` |
| Cutscenes, arena gates, ending | `js/story.js` |
| HUD, menus, pause map | `js/ui.js`, `index.html`, `style.css` |
| Touch, keyboard, gamepad | `js/input.js` |
| Save format and save codes | `js/save.js` |
| Filth effects (ropes, stains, splats, lens), tiles, collision, camera | `js/engine.js` |
| Sound effects and music player | `js/audio.js` |
| Boot, items, main loop, draw order | `js/main.js` |

Never open `js/sprites.js` (generated numbers) or anything in `assets/`.

## Rules
- Scripts share one global scope and load in the order listed in `index.html`. State lives in `G`.
- World units are game pixels: 16 per tile, 270 high on screen. A body is `{x: centre, y: feet, w, h}`. Logic runs at a fixed 60 ticks a second.
- Hero limits: he always has the double jump. Single jump 4 tiles up and 5 across, double 7 up. The only gate is cracked stone, which needs The Great Weight. Keep required gaps inside that.
- Keep save compatibility: add fields to `Save.fresh()`. `Save.F` and `Save.LV` bits are the code format, so changing them breaks old codes.
- Tone: everyone is completely serious, and the magic is violent, obscene and fecal. Never wink. The hero speaks in short sentences. Silence and one fly come before the Reckoning.
- Readability first: stains hold about 1.3 seconds (`STAIN_HOLD` in `js/engine.js`), then dissolve into motes that fly to the hero. Nothing permanent may cover the path.
- Edit in place with small patches. Do not reformat, minify or bundle.

## Check your work
`python3 tools/check.py` proves every item is reachable, the cracked walls still gate the laboratory, and a bot can fight both bosses.

## Assets
- New music: `python3 tools/loop_music.py song.mp3 stage`, then paste the printed start and end into `MUSIC` in `js/config.js`. Names in use: title, stage, boss, victory.
- New sprites: put raw sheets in a folder and run `python3 tools/build_assets.py RAW_DIR`. Grids and sizes are at the top of that file.

## Backlog
1. Swap in the Suno music for `stage` and `boss`.
2. Chapter II as `js/level2.js`. First make `zoneAt()`, the boss arenas in `js/story.js` and the checkpoint list come from the level file, so the game can hold more than one level.
