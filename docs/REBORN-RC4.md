# REBORN — RC4 vertical slice (candidate)

Base: RC3 main commit 1600a65570738373e6ef74b5d280053648135ad7, remote QA and Pages reported success. Main remains the rollback point until PR validation.

## Implemented
- Five original authored SVG scene illustrations for dock, path, hall, store and radio; cached decoded image, dynamic rain/sea highlights and machinery state lights. Existing interaction positions, floor and route guidance remain unchanged.
- Original character silhouette with twelve distinct walking frames, facing and lantern state. Previous renderer is fallback if decoding fails.
- Cached backgrounds bypass legacy static scene generation when ready. No performance number claimed until measured.
- Cache version 0.9.3-rc.4. No new dependency or external service. No change to world.js or saves.
- New Node checks and Chromium component render checks, captures uploaded by CI.

## Limits
SVG illustrations are authored in source; not hand-painted raster pixel art. Only five of forty locations use the new background layer. Character animation is twelve generated poses, not the full planned animation set. No full playthrough, independent visual evaluation, FPS measurement, or physical device test yet. No 9.5 rating claimed. Remaining RC4 locations and RC5–RC10 are not implemented. Do not mark GOLD or merge if CI fails.
