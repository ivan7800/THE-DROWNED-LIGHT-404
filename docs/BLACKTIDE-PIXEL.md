# RC5.1 — BLACKTIDE PIXEL

Replaces the background in the dock and radio room with original AI-assisted raster illustrations at 640×360. The dock has two states for the lighthouse. The independent character atlas is 512×320, with 64×80 cells: eight idle references, eight walking references, eight running references, and a static crouch pose. Frames are extracted and manually masked from the approved original reference sheet, not a fully hand-animated production sprite. The character is used across the campaign. Renderer keeps existing world coordinates, collision, saves, interactions and control scheme. The remaining 38 rooms retain the RC4 SVG fallback; those rooms are not considered final pixel art.

Four required files in assets/pixel/: dock.png, dock-dark.png, radio.png, elias.png. PNGs are delivered separately due to the binary transfer limitation. Do not merge this branch until all four have been committed and the automated QA and actual pixel screenshots have been reviewed. The PWA precaches the new assets. No dependency or external service added.

Known limits: static background rain and some baked ambient lights; original actor reference poses are similar, crouch is static, and directional lantern overlay is approximate. No physical-device or full playthrough claim. The asset preview is a composite, not a game screenshot. No new quality score assigned.
