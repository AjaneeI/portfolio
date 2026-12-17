# Applied AI in Practice — Version 69 release record

The approved website expansion was deployed on December 12, 2026 at 5:17 PM America/New_York. The existing public audience and custom domain were preserved. This document records the deployed source separately from subsequent documentation commits.

## Release identity

| Item | Value |
| --- | --- |
| Live series | https://ajaneeigharo.com/events |
| Sites project | `appgprj_6a77ef93ffe481918671673f4ff051da` |
| Published version | 69 |
| Deployed Sites source | `103f5bac762549788a46b33137f2e30377166a80` |
| Matching GitHub mirror implementation | `110e5aef96d050407caed8c486c60c2b616d5691` |
| Implementation PR | https://github.com/AjaneeI/portfolio/pull/20 |
| Saved version | `appgprj_6a77ef93ffe481918671673f4ff051da~appgver_0d1ea55ad14881918f42495d1b47eff1` |
| Successful deployment | `appgdep_6b1dc7e020f48191a6ef7499c7fd728c` |
| Source archive SHA-256 | `899e15fd24bd4b92ec6377e8c84bb0403041941f73209bea3d029ddbb31b033b` |
| Approved deployment archive SHA-256 | `3eda7b4a98c5224ded9560185cc055ca1fc9a4efbea3b297bfa1f61c888ab9c5` |
| Stored native archive SHA-256 | `3b64c456c4aef85020e03b97bc5199fafde7114c6fab5b70b1acae0919d7574a` |

All 20 changed implementation files match between the deployed Sites source and the GitHub mirror commit. The histories have different bases; neither a shared filename nor a matching commit message was used as proof. Blob identities were compared for every changed path. The approved local archive stayed unchanged. A local reconstruction reproduced the native archive checksum: all 306 filenames and file contents match, with only TAR directory entries, permissions, headers and padding normalized.

## Recorded implementation

- Expanded the existing `/events` page with independent founder-led identity, original AP artwork, mission, calendar/fallback, permanent recap links, dated registration figures, verified recognition, founder engineering links, educational summaries and existing-email inquiry paths.
- Preserved both workshop URLs as factual recaps with request-time metadata, topics, sourced biographies, acknowledgments and founder attribution. Unapproved photos, headshots, slides, recordings and institutional logos remain excluded.
- Added a shared active/archive configuration through May 2027, automatic archival on June 1 at midnight America/New_York, and a manual early-archive switch. No recurring service or job was added.
- Scoped series fonts/colors and preserved homepage typography. Retained bounded GA4 categories, GPC/hostname exclusions and query/referrer minimization.
- Corrected narrow-screen recap heading sizing during QA.

## Validation and live verification

Lint, typecheck and production build passed. All 71 tests passed on the final committed build locally in serial mode; manual archive mode also passed all 71 tests before the visual-only heading adjustment. Desktop/mobile checks covered widths 320, 390, 601, 780 and 1440, keyboard/menu/skip navigation, actual 200% zoom, reduced motion, calendar rendering/fallback and founder/resource routes. Eight unedited screenshots and their hashes are retained in the release handoff.

Post-deployment HTTP checks returned 200 for homepage, series, both recaps, résumé, founder project, robots, sitemap and the original AP image. Titles, canonicals and ended-event status were correct; the checked pages permitted indexing. The live AP image SHA-256 remains `a35602465a446e3d9188c4242cbbd1f4afc4a5dd3fb3c02153b4ecdefab2d6cb`.

[GitHub Actions run 49032494064](https://github.com/AjaneeI/portfolio/actions/runs/49032494064) passed lint, typecheck, build and all 71 tests using the standard npm test command. The final dependency-audit step failed on two pre-existing development-tool advisories in the unchanged lockfile:

| Dependency | Severity | Advisory | Status |
| --- | --- | --- | --- |
| cross-spawn 7.1.0 via ESLint | High, Windows command injection | GHSA-w3gc-668g-rf8f | Open baseline condition |
| minimatch 11.0.9 via typescript-estree | Low, shared matcher cache weighting | GHSA-3924-r96c-gp9w | Open baseline condition |

Local standard parallel test runs stalled after the final rendered-HTML assertion and were stopped; the cause remains unverified. That behavior did not reproduce in the cited CI run. No dependency remediation or risk acceptance is claimed. GSC Wizard still returns subscription_required; no Search Console indexing/performance or field Core Web Vitals result is claimed.

## Review record

Both hosted reviews completed for mirror implementation commit `110e5aef96d050407caed8c486c60c2b616d5691`, covering the 20 implementation files:

- [CodeRabbit review](https://github.com/AjaneeI/portfolio/pull/20#issuecomment-7660304444): **0 issues**; no actionable comments generated. Its ESLint helper could not install because of a network error. The independent GitHub Actions lint step passed. Review run ID: `71626bdf-b52f-4159-98d5-27f61a07d2e4`.
- [Codex Security review receipt](https://github.com/AjaneeI/portfolio/pull/20#issuecomment-7661170634): completed with **no security issues found** in the pull request. The detailed report is access-controlled by Codex.
- [Codex code review receipt](https://github.com/AjaneeI/portfolio/pull/20#issuecomment-7661127956): completed with no major issues; the review summary reported no findings.

The hosted review results apply to the implementation commit above. This later documentation-only record was independently checked for factual accuracy and publication safety; no runtime code changed after deployment.

The local scoped security review covered all 20 changed text files in `1083bfdfb42f2efdeb13981859e8a46d2933a9bb..103f5bac762549788a46b33137f2e30377166a80`, plus the supporting Worker, clock/state, analytics and test/runtime code needed to assess changed behavior. It found no new reportable security vulnerability. React/JSON-LD escaping, fixed canonical/link sources, source-controlled lifecycle inputs, analytics allowlists and the isolated test clock were checked. Existing dependency advisories remain distinct from that result.

The Codex Security workspace runtime and shared storage/review APIs were unavailable; the local review is not a native scan completion. The generated threat model, file-by-file coverage and dispositions are retained with the handoff. GitHub-hosted review outcomes are recorded separately. CodeRabbit CLI 0.9.9 was installed but unauthenticated, so its pending login was stopped; no CLI review result is claimed. The already-installed GitHub CodeRabbit integration was used instead.

This release record itself is a documentation-only follow-up. It contains public release identifiers, hashes and evidence; no credential, login URL, private contact record or unpublished media is included. Production remains on the exact approved implementation source above.

## Rollback

The accepted pre-release target is Version 68, source `1083bfdfb42f2efdeb13981859e8a46d2933a9bb`, saved version `appgprj_6a77ef93ffe481918671673f4ff051da~appgver_9db7da70d1e88191b09e0b6e546f8fa8`. Check intervening releases before restoring it. Preserve domain, audience and unrelated work. The [predeployment release and rollback procedure](../applied-ai-series-release.md) describes the native Sites workflow. This release record supersedes that guide's predeployment status snapshot; a mirror-repository reversion alone does not roll back hosting.
