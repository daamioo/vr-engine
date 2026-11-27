# vr-engine

The shared engine of the Quest WebXR games ([ChemLab](https://github.com/daamioo/vrChem),
[Kocia Kawiarnia VR](https://github.com/daamioo/vrCatCaffe)). Plain ES modules, no build step,
Three.js vendored in `vendor/three`. Each game includes this repo as the git submodule `engine/`.

## In a game
`index.html` import map:
```json
{ "imports": {
    "three": "./engine/vendor/three/three.module.js",
    "three/addons/": "./engine/vendor/three/addons/",
    "engine/": "./engine/src/" } }
```
Then `import { World } from 'engine/core/World.js';`. Node tests/tools get the same names with
`node --import ./engine/tools/node-register.mjs …` (or by registering `engine/tools/node-hooks.mjs`).

`package.json` scripts:
```
"start": "node engine/tools/serve.mjs --port 8000 --name \"My game\"",
"check": "node engine/tools/check-syntax.mjs src tools test engine/src engine/tools"
```
CI: `actions/checkout` with `submodules: true`; the Pages site needs `engine/src` and `engine/vendor`.

## What's here (`src/`)
- `core/` `World` (service locator + entities + timers; games subclass it to add their own sets),
  `Entity`, `EventBus`, `Registry` (name → class), `ConfigLoader(source, files)`.
- `input/` abstract `Hand`, `XRHand` (controllers + hand tracking, ghost hand when held back by a
  wall), `DesktopHand` / `DesktopRig` (PC test mode), `InteractionSystem` (grab / release / throw,
  controls, solid walls), `XRLocomotion` (stick walk, snap turn, grab-the-air move).
- `physics/` `PhysicsSystem` (gravity, support surfaces, rolling, ball collisions), `Surface`,
  `RoomBounds` (optional: set `world.roomBounds` to make walls solid for hands and held things).
- `audio/` `AudioService` (procedural sounds, positional `play(name, vol, { pos, pitch, key })`;
  games subclass it and add recipes), `LoungeLoop` (generated radio music).
- `effects/` `ParticleSystem` (pooled GPU points; games build their own named pools),
  `HeadInsideFade` (head in a wall or solid surface fades the view, smoothly).
- `ui/` `CanvasPanel`, `util/` `bake` (merge meshes per material).
- `tools/` `serve.mjs` (static dev server, serves the current directory), `check-syntax.mjs`,
  `node-hooks.mjs` / `node-register.mjs`.

## Working on it
Change the engine inside a game's `engine/` folder (it's this repo), commit and push here, then
commit the new submodule pointer in each game that should use it (`git add engine`). The other
game keeps its pinned version until you run `git submodule update --remote engine` there.
Rules for all games: prefer in-world physical interactions over buttons; nothing may flash or strobe.
