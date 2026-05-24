## Runtime Rendering Contract (Mandatory)

- The runtime and level preview must render through **one HTML5 canvas only**.
- **Do not use HTML/CSS layout** for game visuals, UI, text, overlays, or effects.
- All scene composition must happen on a **canonical offscreen canvas at `1920x1080`**.
- Every drawable (images, UI, effects, and text) must be **blitted into canonical space**.
- Runtime text must be **rasterized to bitmap first** (cached bitmap/atlas), then blitted.  
  Do not rely on direct live text layout in presentation space.
- The visible canvas is a **presentation surface only**: it displays a scaled copy of the canonical frame.
- On dialog/window resize, **only final canvas scaling changes**.  
  Canonical coordinates, layout, and proportions must not be recomputed per viewport size.
- Input/hit-testing must map pointer coordinates from display space back into canonical (`1920x1080`) space.
- Prohibited: DOM overlays, CSS-driven responsive game layout, per-element viewport-space scaling/reflow.

### Acceptance Rule
At any window/dialog size, the frame must be a proportionally scaled version of the same `1920x1080` composition, with no independently resizing sub-elements.

## Tooling Note (Mandatory)

- In this repository, use `.\.tools\rg.exe` for ripgrep searches.
- Do not use bare `rg` because the PATH-resolved `rg.exe` may be non-runnable in this environment.
- Preferred examples:
  - `.\.tools\rg.exe --files`
  - `.\.tools\rg.exe "pattern" .`
