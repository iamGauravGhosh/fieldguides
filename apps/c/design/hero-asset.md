# C hero illustration

## Interactive 3D model

The homepage now loads `docs/public/models/c-sculpture.obj`, an actual beveled, extruded C mesh with a separate plinth. `c-sculpture.mtl` provides editable aluminium and graphite materials for 3D applications. Regenerate both with `node scripts/create-c-model.mjs`.

The model is also generated into `docs/.vitepress/theme/assets/c-sculpture.obj` and imported as a Vite raw asset. The bundled and downloadable models are checked for equality. Scene startup does not depend on a separate OBJ network request.

The dependency-free WebGL renderer in `docs/.vitepress/theme/sculpture.mjs` uses broad studio-card reflections, smooth rounded bevels around the whole outline (including both terminals), and a shadow projected from the actual model. The C stays grounded on its smaller graphite plinth as it rotates. The material contains no high-frequency procedural texture. The shadow is sampled directly by the plinth material, so it cannot leak onto the background or fight with a coplanar shadow polygon.

Pointer dragging and keyboard rotation remain available. Home resets the view. The pause control freezes idle motion; reduced-motion preferences disable it. Animation stops while offscreen or in a hidden tab, and GPU resources are released on unmount.

If WebGL creation or shader initialization fails, `sculpture-software.mjs` rasterizes the same mesh with a per-pixel depth buffer and interpolated smooth normals, then presents the pixels through Canvas 2D at up to 24 fps. It uses the same lighting and projected shadow as WebGL; triangle sorting and per-triangle flat colors are no longer used. Backing resolution is capped at 600 pixels and frame buffers are reused. Dragging, keyboard controls, pause, and reduced-motion support remain available. Context loss switches to software rendering. The original PNG remains the loading/last-resort fallback. Initialization failures are reported in the console and expose a retry control. The active backend is available as `data-renderer` on `.cg-sculpture`.

The OBJ contains 4,576 triangles, with smooth curved surfaces, rounded bevels, real front/back surfaces, and closed end caps. It is geometry generated in code, rather than the original image projected onto a plane.

`c-sculpture-review.png` shows four native OpenGL ES renders of the updated model. This is a renderer review sheet, not a browser screenshot. The corresponding software render was compared against the first OpenGL ES frame; the mean RGB difference was below one byte level.

## Original fallback illustration

Asset: `docs/public/images/c-sculpture.png` (1254 × 1254 RGBA PNG with transparency).

Created with the built-in image generation tool in transparent-background mode. The selected original was copied into the project without image processing.

The page composition follows the split hero, restrained type, and bordered sections observed in the official [Vite landing-page source](https://github.com/vitejs/vite/blob/main/docs/.vitepress/theme/landing/Hero.vue). The C illustration is a newly generated asset.

## Final prompt

Use case: stylized-concept. Asset: hero illustration for a refined developer documentation website about the C language. Create a premium physically rendered 3D product still of ONE uppercase letter C, a substantial machined aluminium sculptural glyph with deep extrusion and precise chamfered edges. The C is instantly legible, not G, not C++, no plus signs. Three-quarter isometric camera, slightly elevated. Brushed silver-white front surface, graphite-grey side faces, subtle cool violet edge light and soft natural studio shadow. The glyph floats a little above a thin charcoal square plinth, itself rotated in perspective. The whole sculpture is centered and fills about 70 percent of a square composition, generous empty margin, uncluttered. Confident industrial material quality, minimal technical editorial art, elegant and calm. No UI, no surrounding text, no logos, no circuits, no tiny floating cubes, no particles, no neon fog, no colorful gradients. Transparent background with a clean alpha cutout, preserve any soft object shadow. Output one high-quality square image.
