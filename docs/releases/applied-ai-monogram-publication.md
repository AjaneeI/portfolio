# Approved AP monogram publication

The user approved the sharper 1254 × 1254 AP monogram. It replaces the 480 × 480 display asset with approximately 6.83 times the pixel count. The original remains unchanged. The lossless WebP was verified pixel-identical to the approved restored PNG before approval and is recovered from its committed GitHub blob unchanged.

- Asset: `public/applied-ai-in-practice-ap-monogram-hires.webp`
- Dimensions: 1254 × 1254
- Bytes: 788,780
- SHA-256: `6582226b0fe0ff12ec707990c054e9d3fdf0cead5c325258ee6db70ec44781e7`
- Original PNG SHA-256: `a35602465a446e3d9188c4242cbbd1f4afc4a5dd3fb3c02153b4ecdefab2d6cb`

Homepage/events image references and workshop social/schema images use the sharper asset. Square aspect ratio and CSS layout are preserved. Matching image dimensions and existing rendered-test expectations are updated.

The earlier candidate was based on Version 69. At publication preflight, Version 71 was live and Version 72 contained an unpublished publications feature. This release is rebased onto the exact live Version 71 source `ad9957e1ff9bfa11e84a36af39853c4fa0af70dc` so current live changes are retained. The Version 72 source `d2e25c0ca8f9e5b03fe667f2a5ce8e41b46534ca` and archive remain preserved separately. Its source is protected by `preserve/unpublished-version-72`; pending publications work will be restored on the configured source branch after the approved archive is saved, with the sharper image retained. This approval covers the monogram publication.

The release receipt records the exact source, deployment archive, saved version, deployment result and live asset verification. Version 71 is the pre-monogram rollback target; refresh later releases before rollback.

## Publication result

Version 73 deployed successfully. Live series: https://ajaneeigharo.com/events.

- Published source: `2c92d17419664c7cfa0e061b6afe7756365d98fd`.
- Saved version: `appgprj_6a77ef93ffe481918671673f4ff051da~appgver_41b4e30549548191af9dfac11be3bcff`.
- Deployment: `appgdep_6b3036264fc8819180e6a042e1862d14`, status succeeded.
- Deployment archive SHA-256: `878a43fef843f1d46711232ce1db56e61735794d4df4654a99a48dcebd46a1ce`; native saved archive and local approved build matched exactly.
- Lint, typecheck and build passed. All 76 tests on the refreshed live baseline passed with zero failures, skips or cancellations.
- Live homepage, events and recap pages reference the sharper asset. WebP response bytes and 1254 × 1254 dimensions match the approved file. The original PNG remains byte-identical. Existing Insights remains live; the unpublished publications route remains unpublished.
- Source main is restored to `f51538a0f8719b77025326134857871888622828`, retaining the unpublished Version 72 publications work and the approved sharper image. The original draft also remains at `preserve/unpublished-version-72`. Before publishing that separate feature, build/save from the restored source; the older Version 72 archive predates this approved image.
- Pre-monogram rollback target is Version 71, saved ID `appgprj_6a77ef93ffe481918671673f4ff051da~appgver_4c256aacc4d881918e3a53df72e29831`, source `ad9957e1ff9bfa11e84a36af39853c4fa0af70dc`. Recheck intervening releases before rollback.
