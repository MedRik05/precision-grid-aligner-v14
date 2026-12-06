# Changelog

## 2.1.0 — Configurable calibration area

- Added a calibration-area selector with sizes from 2×2 through 20×20 cells.
- Kept 3×3 as the default for existing scenes and users.
- Persisted the selected calibration area per Scene using module flags.
- Updated grid geometry calculations for square, horizontal hex, and vertical hex grids to use the selected cell count.
- Updated the live preview to draw the selected number of cells instead of a fixed 3×3 area.
- Updated Russian, English, and German UI text.
- Updated documentation for the configurable calibration area.

## 2.0.0 — Foundry VTT v14 port

- Ported persistent background calibration to the v14 Scene model: scene dimensions use `width`/`height`, and background offset uses `shiftX`/`shiftY`.
- Removed writes to the retired `Scene.background` scale/offset fields; v14 background textures are stored on Level documents.
- Identify the currently viewed Level background by matching its source against rendered meshes in `canvas.primary.levelTextures`; verify that the texture has finished rendering before reporting success.
- Avoid repeated Scene dimension updates during final calibration to reduce repeated core repositioning of existing placeables.
- Fixed temporary hex-grid orientation by setting `columns` and `even` explicitly.
- Corrected fallback hex measurements to the Foundry v12+ short-diagonal convention.
- Replaced direct reads of `Scene._source` with the public `Scene.toObject()` method where scene data is read.
- Added Russian localization and updated English/German warning text for v14 scene resizing behavior.
- Added GitHub Actions packaging for Foundry-compatible release manifests and ZIPs.
- Preserved the original module ID and MIT license.

## 1.0.5 — Original upstream release

See the original project history at https://github.com/zooza121/precision-grid-aligner.
