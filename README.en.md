# Precision Grid Aligner — Foundry VTT v14

A community-maintained v14 port based on the original [zooza121/precision-grid-aligner](https://github.com/zooza121/precision-grid-aligner) project.

- Package version: `2.0.0`
- Module ID: `precision-grid-aligner`
- Minimum Foundry version: `14`
- License: MIT (the original `LICENSE` is retained)

## Features

Align a Foundry grid to an existing battlemap using two draggable anchors placed three grid spaces apart. Supports square, horizontal hex, and vertical hex grids, feet-based measurements, optional 5-ft subdivisions, independent X/Y calibration, Russian/English/German localization, a Scene Controls launcher, and `Shift+G`. Changes are applied only after clicking Apply and are available to GMs.

## Foundry v14 changes

In v14, background media is stored on `Level` documents rather than in the older `Scene.background` field. Scene dimensions and the background offset relative to the grid use the supported Scene fields `width`, `height`, `shiftX`, and `shiftY`. The port no longer writes the obsolete `Scene.background.scaleX`, `scaleY`, or `offsetX/offsetY` fields.

Measurement uses the currently viewed Level (`canvas.level`): the module locates its rendered background in `canvas.primary.levelTextures` by matching the mesh source against `canvas.level.background.src`. If the Level has no dedicated background, the Scene background is used. Scene dimensions and grid settings are shared by all Levels in a Scene, so changing them may also affect other Levels. Review every Level that uses a different background image after applying the alignment.


## Limitations and caution

- In v14, the background belongs to the currently viewed `Level`, but grid settings and Scene dimensions are shared by all Levels in that Scene. Review other Levels with different backgrounds or aspect ratios after calibration.
- Changing `Scene.width` and `Scene.height` may cause Foundry itself to reposition existing placeables. This module does not scale the geometry of tokens, walls, lights, tiles, drawings, or other objects. Back up the Scene before applying; align maps before placing objects whenever possible.
- The algorithm corrects X/Y scale and offset; it cannot remove perspective distortion or a map whose grid spacing changes across the image.
- Review the Scene after applying, especially if it already contains walls, lights, tiles, or multiple Levels.

## Verification

This package has passed static JavaScript, JSON, localization, package-layout, and ZIP checks. The code was compared with the public Foundry v14 API documentation. A live Foundry v14 runtime was not available in this environment, so no in-client test was performed. Before publishing, test square, horizontal hex, vertical hex, background offset, reopening the Scene, and all Levels on a duplicate Scene.

## Upstream and license

Based on [zooza121/precision-grid-aligner](https://github.com/zooza121/precision-grid-aligner). MIT License; see [`LICENSE`](LICENSE).
