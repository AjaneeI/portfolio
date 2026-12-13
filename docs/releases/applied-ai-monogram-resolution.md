# Higher-resolution AP monogram candidate

Requested change: improve the blurry Applied AI in Practice monogram while preserving its design and proportions.

The restored raster is 1254 × 1254 pixels, compared with the supplied 480 × 480 original: 2.61 times the width and about 6.83 times the pixel count. Black lettering edges and the violet underline are clean, with a warm cream background. The original remains unchanged and available at its existing URL.

| Asset | Dimensions | SHA-256 |
| --- | --- | --- |
| Original `public/applied-ai-in-practice-ap-monogram.png` | 480 × 480 | `a35602465a446e3d9188c4242cbbd1f4afc4a5dd3fb3c02153b4ecdefab2d6cb` |
| Restoration `public/applied-ai-in-practice-ap-monogram-hires.webp` | 1254 × 1254 | `6582226b0fe0ff12ec707990c054e9d3fdf0cead5c325258ee6db70ec44781e7` |

The derivative was restored from the original with an image-restoration tool and refined against the original colors. A lossless WebP encoding reduces transfer size to 788,780 bytes; decoded RGB pixels were verified identical to the restored PNG. The new filename ensures browsers request the sharper asset instead of reusing the old cached image.

The homepage series module, events hero, and workshop social/structured images reference the sharper file. Image dimensions and existing rendered-page expectations are updated. CSS, page layout, registration behavior, dependencies and editorial content are unchanged. The candidate preserves the existing square aspect ratio.

Lint, typecheck, build and the existing 71-test suite passed during verification. The final WebP build and tests are recorded in the accompanying handoff. No new tests were added for this image-only change.

Production remains Version 69 pending the user's deployment approval, as required earlier in the conversation. Its approved source remains `103f5bac762549788a46b33137f2e30377166a80`. The monogram-only candidate is prepared separately. Newer LinkedIn edits on the GitHub feature branch are preserved as parallel work; this asset update does not authorize their production publication.
