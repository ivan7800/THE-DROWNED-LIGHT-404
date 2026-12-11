# RC4.2 ART REBORN III

Adds separate authored illustrations for the remaining 21 rooms: three Presence rooms, six final rooms and twelve optional dossier rooms. All forty room IDs are now mapped to the Reborn background renderer. Hazard overlays follow the original phase thresholds and danger widths. Actor, items, movement, world and save model are unchanged. Cache retains up to twelve decoded scene images and matching raster canvases; this is a bound on retained objects, not a measured browser memory or FPS result. PWA cache updated.

RC4.1 initially failed the warehouse visual comparison because the player occluded the indicator; added elevated solved indicator and a clear test viewpoint, then remote CI passed. RC4.1 was reviewed in nineteen real Chromium captures and merged. The remaining twenty-one rooms in this PR require their own CI and visual acceptance. Tests cover all room IDs, actual image decoding, bounded caches and nine state comparisons. Component tests use prepared states, not full playthroughs.

Visuals remain code-authored illustrations with a dithered raster treatment, not hand-painted premium pixel art. No 9.5 rating claimed. Physical device tests, real campaign duration, measured performance, creature artwork, gameplay overhaul and RC5–RC10 remain outstanding.
