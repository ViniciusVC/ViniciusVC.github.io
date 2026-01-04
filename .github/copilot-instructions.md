# Copilot instructions for this repo

Purpose
- Help AI coding agents be immediately productive in this multi-project static-site repository of small JS/HTML games and tools.

Big picture
- This repository is a collection of independent, self-contained projects. Each project typically lives in its own folder (for example, `vvcword/`, `sereia/`, `pokemon/`, `mikeygodot/`) and contains an `index.html`, a `js/` subfolder, and asset folders like `img/` and `sons/`.
- There is no central build system or bundler: most code is loaded via `<script>` tags. Some projects use module scripts (`three.module.js`) or Web Workers (`index.worker.js`) and audio worklets (`index.audio.worklet.js`).

Key patterns & conventions
- Entry points: look for `index.html` in the project root or subfolders — this is usually the app entry.
- Static assets: images are under `img/`, sounds under `sons/` or `soung/`, scripts under `js/`.
- Libraries: `assetsv5/js/` contains third-party libs like `three.js` / `three.module.js` and `PointerLockControls.js`.
- Global state: many projects use global variables and direct DOM/script interactions (no framework). Expect imperative code and single-file game loops (e.g., `vvcword/js/fase1.js`, `mechastrology/index.html`).

Integration points & external deps
- three.js and PointerLockControls are used for 3D projects (`assetsv5/js/three*.js`).
- Some projects include Godot exported files (see `mikeygodot/index.pck` and `index.js`).
- Audio uses Web Audio API and AudioWorklet in some folders (see `mikeygodot/index.audio.worklet.js`).

How to run locally
- No build step for most projects. Serve the repo root with a simple static server and open the project's `index.html`:

```
python3 -m http.server 8000
# or
npx http-server -c-1
```

Debugging tips
- Use browser DevTools console and network panel; missing assets are common (check relative paths).
- When editing, prefer editing files under the specific project folder (e.g., `vvcword/js/`) and reload the page.
- Watch for mixed script types: some apps load module scripts, others load classic scripts — do not change `<script type>` unless you understand the module boundaries.

Where to start when changing behavior
- Inspect the project's `index.html` to see which JS files are loaded and in what order.
- Example: to understand the map editor, open `vvcword/index.html` and read `vvcword/js/editor_de_mapa.js`.
- Example: 3D features usually reference `assetsv5/js/three.module.js` or `assetsv5/js/three.min.js`.

Commit & PR notes for AI agents
- Keep edits minimal and localized to one project folder when possible.
- Preserve filenames and script tag types; updating only implementation inside `js/` files is safest.
- When adding new dependencies, include clear usage notes in the project's `index.html` and update this file with a short note.

If something is unclear
- Ask which project/folder to focus on and whether the change should be global (affecting multiple folders) or local to one subproject.

Files worth reviewing first
- `README.md` (repo root) — high-level overview.
- `assetsv5/js/three.module.js` and `assetsv5/js/PointerLockControls.js` — common libs.
- `vvcword/js/editor_de_mapa.js`, `vvcword/index.html` — example of a larger in-repo tool.
- `mikeygodot/` — contains a Godot export and shows a different integration pattern.

End.
