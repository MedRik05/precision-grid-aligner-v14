# Precision Grid Aligner — Foundry VTT v14

A community-maintained Foundry VTT v14 port based on the original [zooza121/precision-grid-aligner](https://github.com/zooza121/precision-grid-aligner) project.

- Package version: `2.1.0`
- Module ID: `precision-grid-aligner`
- Minimum Foundry version: `14`
- License: MIT (the original `LICENSE` is retained)

## Features

Align a Foundry grid to an existing battlemap using two draggable anchors placed on opposite diagonal corners of a configurable calibration area. Choose an area from `2×2` to `20×20` cells; the default is `3×3`. The selected area is saved per Scene and restored when the wizard is opened again.

Supports square, horizontal hex, and vertical hex grids, feet-based measurements, optional 5-ft subdivisions, independent X/Y calibration, Russian/English/German localization, a Scene Controls launcher, and `Shift+G`. Changes are applied only after clicking Apply and are available to GMs.

## Choosing the calibration area

Select a size from `2×2` through `20×20` in the wizard, then place the two markers on opposite diagonal corners of that area. The preview and all measurement calculations use the selected cell count. For a square grid, `4×4` means four cells horizontally and four cells vertically. Hex grids use Foundry's corresponding grid-cell coordinates.

A larger measurement area generally reduces the relative impact of small marker-placement errors. It cannot, however, correct perspective distortion or non-uniform grid spacing in the map image. Choose a region where the map's grid lines are clear and regular.

## Foundry v14 changes

In v14, background media is stored on `Level` documents rather than in the older `Scene.background` field. Scene dimensions and the background offset relative to the grid use the supported Scene fields `width`, `height`, `shiftX`, and `shiftY`. The port does not write the obsolete `Scene.background.scaleX`, `scaleY`, or `offsetX/offsetY` fields.

Measurement uses the currently viewed Level (`canvas.level`): the module locates its rendered background in `canvas.primary.levelTextures` by matching the mesh source against `canvas.level.background.src`. If the Level has no dedicated background, the Scene background is used. Scene dimensions and grid settings are shared by all Levels in a Scene, so changing them may also affect other Levels. Review every Level that uses a different background image after applying the alignment.

## Limitations and caution

- Changing `Scene.width` and `Scene.height` may cause Foundry itself to reposition existing placeables. This module does not scale the geometry of tokens, walls, lights, tiles, drawings, or other objects.
- The algorithm corrects X/Y scale and offset; it cannot remove perspective distortion or a map whose grid spacing changes across the image.
- Back up the Scene before applying. Align maps before placing objects whenever possible.

## Upstream and license

Based on [zooza121/precision-grid-aligner](https://github.com/zooza121/precision-grid-aligner). MIT License; see [`LICENSE`](LICENSE).
