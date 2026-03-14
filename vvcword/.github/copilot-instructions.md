**Multi-Motor Game Project Overview**

## 🎮 Project Structure - Three Game Engines

This project contains **3 independent game renderers** in a single codebase, each with different rendering approaches:

| Engine | Directory | Tech | Inspiration | Use Case |
|--------|-----------|------|-----------|----------|
| **Raycasting 2D** | `raycasting_grid/` | Canvas 2D + Raycasting | Wolfenstein 3D | Classic 2D rendering, performance testing |
| **BSP Segmented** | `bsp_segmentos/` | Canvas 2D + BSP Trees | Doom II | Complex geometry, visibility culling |
| **3D Real (Three.js)** | `com_threejs/` | WebGL + Three.js | Modern 3D Engines | Full 3D gameplay, realistic graphics |

### Shared Assets
All three engines share:
- Texture library in `/img/` (organized by category and universe/theme)
- Audio assets in `/sons/`
- Level encoding system (RegraTIPO — numeric tile codes)
- Universe themes (Wolf, Playtime, etc.)

---

## 🏗️ Three.js Engine (`com_threejs/`) - Detailed Specs

**This section focuses on the Three.js implementation detailed below.**

### Entry Point
- **File**: `index.html` in `com_threejs/` subdirectory
- **Load as**: `type="module"` for ES6 imports
- **Start**: Call `init(NumFase, debug)` from console
  - Example: `init(1, false)` → Level 1, no debug
  - Example: `init(3, true)` → Level 3, debug enabled

### Key Module Responsibilities

**`js/index.js`**
- Core game loop and scene management
- Camera initialization and control (PointerLockControls from `controlesCamera.js`)
- Phase/level loading and object instantiation
- Event binding: `btInit1`, `btInit2`, `btInit3`, `btInit4` (level buttons)
- DOM targets: `DivCanvasID` (renderer), `DivIntro` (intro screen), `stats` (debug), `idAudioAmbiente` (ambient sound)

**`js/fases.js`**
- Defines level maps as **multi-layer arrays**
- Each layer is a 2D grid of numeric codes
- Runtime map mutation: `faseAtual[layer][x][y][1] = objectIndex` (stores object references)
- Returns fase object with metadata

**`js/regradositens.js`**
- Core mapping: `RegraTIPO(code)` → interpret numeric tile codes
- Inverse: `SubtraiTIPO(code)` → extract type index from code
- Constants for tile encoding (how numbers map to `inimigo`, `porta`, `solidos`, etc.)

**`js/materiais.js`** and **`js/imglist*.js`**
- Material setup per-universe theme
- Texture loading and Three.js Material assignment
- `initMaterial(theme)` returns object: `{ textura: THREE.Texture, material: THREE.MeshStandardMaterial, ... }`
- Factory functions expect: `material.rachadura`, `material.sangue`, `material.portas`, etc.

**Object Factories** (`js/inimigo.js`, `js/porta.js`, `js/objetos.js`, `js/decoracao.js`, `js/solido.js`)
- All factories follow pattern: `criaX(index, layer, x, y, THREE, data, id, listIndex, debug)`
- `index.js` instantiates objects and builds scene based on fase map codes
- Objects pushed to global arrays: `listObjEmCena`, `listObjClicavel`, `listaDeInimigos`, etc.

**`js/controlesCamera.js`**
- Player movement (WASD, mouse)
- Pointer lock integration for first-person camera control
- Raycasting for ground-level collision detection

### Critical Patterns & Conventions

**Map Data Structure (Shared Across All Engines)**
```
fase = Array of layers
layer = 2D grid of numeric codes
cell code = numeric value interpretable by RegraTIPO()
```
- **Mutation at runtime**: `faseAtual[layer][x][y][1] = totalObjetos` (stores object index)
- **Type helper requirement**: Always use `RegraTIPO()` / `SubtraiTIPO()` instead of hardcoding offsets

**Global Arrays (Enforce Consistency)**
- `listObjEmCena` — all objects in scene
- `listObjClicavel`, `objClicavelHead` — clickable objects
- `listaDeInimigos` — enemy references

**Naming Convention**
- Variables/functions: `camelCase(PT-BR)` e.g., `funPontos()`, `verificaInimigoPerto()`
- Constants: `UPPER_SNAKE_CASE` e.g., `MAX_DEPTH`, `FOV`
- Classes: `PascalCase` (when used)
- Modules: relative ES imports, no bundler unless updated in HTML

**No Bundler Assumption**
- Code uses ES6 `import`/`export` with relative paths
- If changing to CommonJS or adding a bundler, also update `index.html` import map

---

### Three.js Specific Patterns

**Material Factory Pattern**
```javascript
// materiais.js
export function initMaterial(universe) {
  return {
    textura: THREE.Texture,
    rachadura: THREE.MeshStandardMaterial,
    sangue: THREE.MeshStandardMaterial,
    portas: THREE.MeshStandardMaterial,
    ...
  }
}
```
Factories expect fields like `material.rachadura`, etc. — maintain this contract.

**Object Factory Signature** (all object types follow):
```javascript
criaInimigo(index, layer, x, y, THREE, data, id, listIndex, debug)
```

---

## How to Extend or Modify

### Add a Texture to Wolf Universe
1. Save image in `img/[category]/wolf/`
2. Update `js/imglist_wolf.js` to load it
3. In `js/materiais.js`, add mapping so factories find it:
   ```javascript
   material.novoNome = new THREE.MeshStandardMaterial({ map: textures.novoNome })
   ```
4. Use in factory: `material.novoNome`

### Add a New Level
1. Create `js/fase[N].js` with export `fase_modelo[N]()`
2. Define layer arrays using RegraTIPO numeric codes
3. Import in `js/fases.js`, add to main `fase()` function
4. Call from console: `init(N, false)`

### Add a New Object Type
1. Create factory e.g. `js/boticao.js` with signature matching existing patterns
2. Push to `listObjClicavel` if clickable
3. In `index.js`, instantiate based on tile code from `regradositens.js`
4. Ensure `RegraTIPO()` knows the new type code

### Add a New Enemy
1. Define in `js/inimigos_[tema].js` (properties: tipo, vida, velocidade, sprite, AI)
2. Add textures in `img/inimigos/[tema]/`
3. Register in `imglist_[tema].js`
4. Reference in fase maps with unique IDs

---

## Runtime & Debugging

**Programmatic Level Start**
```javascript
// Console
init(1, false)  // Level 1, no debug
init(3, true)   // Level 3, debug enabled (verbose logging, stats display)
```

**DOM Hooks**
- `DivCanvasID`: Required before renderer init; renderer appended here
- `DivIntro`: Hidden when level starts
- `btInit1`, `btInit2`, `btInit3`, `btInit4`: Level selector buttons
- `idAudioAmbiente`: Background music/ambience element
- `stats`: Debug info display (FPS, draw calls, etc.)

**Useful Global Variables**
```javascript
pause              // true = paused, false = playing
faseAtual          // Current phase/level data object
info               // { nomeDaFase: "1", universo: "Wolf", ... }
```

---

## Common Pitfalls & How to Avoid

❌ **Renaming DOM IDs without updating `index.js`**
- e.g., changing `DivCanvasID` to `canvas-id`
- → Renderer fails to initialize
- ✅ Update both HTML and `index.js` bindings

❌ **Changing numeric tile codes without `regradositens.js`**
- e.g., hardcoding `type === 6` instead of using `RegraTIPO()`
- → Encoding breaks when sharing maps between engines
- ✅ Always use `RegraTIPO()`, `SubtraiTIPO()`

❌ **Non-module scripts in index.html**
- e.g., `<script src="old.js"></script>` instead of ES6 import
- → Breaks module isolation, variable conflicts
- ✅ Use ES6 modules exclusively

❌ **Forgetting to implement change in all 3 engines**
- e.g., adding new enemy type only to raycasting, not to BSP or Three.js
- → Feature incomplete, test coverage fails
- ✅ For shared changes, implement in all 3 engines with consistent API

---

## Multi-Engine Workflow

### Identify Impact Zone
Before editing, ask: "What does this change affect?"
- **Local to engine** (e.g., raycasting optimization) → Edit only `raycasting_grid/js/play.js`
- **Shared assets** (e.g., new texture) → Affects `/img/`, all 3 engines see it
- **Shared encoding** (e.g., RegraTIPO) → Affects all 3 engines, must update `regradositens.js` in each

### Port Features Between Engines
When moving a working feature from one engine to another:
1. **Analyze API differences** (raycasting uses different player object than Three.js)
2. **Adapt rendering calls** (Canvas 2D vs. Three.js scene graph)
3. **Preserve RegraTIPO contract** (same numeric codes, same semantics)
4. **Test in all 3 engines** to ensure compatibility

### Organize Code Across Engines
```
Feature in raycasting_grid/    → ported → bsp_segmentos/     → ported → com_threejs/
      play.js                                play.js                      index.js
      (performance focus)        (BSP focus)                  (3D focus)
```

---

## Additional Resources

- **Raycasting fundamentals**: Read `raycasting_grid/copilot-instructions.md` (if exists)
- **BSP concepts**: Check `bsp_segmentos/` documentation
- **Three.js patterns**: Refer to official [Three.js docs](https://threejs.org/docs/)
- **Game loop**: Compare `animate()` implementations across all 3 engines

---

**Last Updated**: March 2026  
**Version**: Multi-Engine Stable  
**Status**: Educational/Test Suite  
**Engines**: 3 (Raycasting, BSP, Three.js)
