# Applied AI in Practice release and rollback

This guide covers the existing professional website and its `/events` expansion. The candidate must be fully reviewable before requesting production approval. The current task authorizes reversible development, validation, packaging, and a saved candidate; publishing to production requires Ajanee's explicit approval. Saving a version is not deployment, and a GitHub mirror update is not deployment.

## Release identity and receipt

| Item | Verified value / release status |
| --- | --- |
| Existing public site | `https://ajaneeigharo.com` |
| Existing Sites project | `appgprj_6a77ef93ffe481918671673f4ff051da` |
| Baseline production | Version 68 |
| Baseline Sites source commit | `1083bfdfb42f2efdeb13981859e8a46d2933a9bb` |
| Baseline saved version ID | `appgprj_6a77ef93ffe481918671673f4ff051da~appgver_9db7da70d1e88191b09e0b6e546f8fa8` |
| Baseline successful deployment | `appgdep_6b10779e4ac48191a71e71cb52c49cf4` |
| GitHub mirror | `https://github.com/AjaneeI/portfolio` |
| Baseline mirror main commit | `141285cdb2ea9ff2005af6d5ab0a4883728ce13b` |
| Feature branch | `feat/applied-ai-series-expansion` |
| Tested candidate source commit | Recorded in the companion `release-receipt.json` after the candidate commit |
| Candidate source/deployment archive and SHA-256 | `candidate-deployment.tar`; exact SHA-256 recorded in companion receipt |
| Candidate saved Sites version | Not saved; existing Sites source branch and production remain unchanged |
| Candidate owner preview and browser evidence | Existing Cloud port-3000 preview serves `/events`; desktop/mobile, keyboard, 200% zoom, reduced-motion and calendar QA completed; screenshots accompany the receipt |
| Mirror PR / merge commit | Draft PR and mirror commit are recorded in the companion receipt |
| Production approval / deployment | Not granted or performed by this guide |

Project identity is declared in `.openai/hosting.json`; preserve it and the existing audience. Production uses the Sites source repository and Vinext/Cloudflare Worker output. The public GitHub repository is a source mirror. Preflight found matching relevant blobs between baseline Sites source and mirror main despite different commit histories. Recheck moved heads before synchronization or release; do not assume that equal filenames establish equal content.

## Program lifecycle

`app/events/series-config.mjs` is the single configuration for the series name, descriptor, tagline, founder, registration calendar, nullable organizational LinkedIn URL, mode, and archive cutoff.

- `mode: 'active'` supports programming only before the cutoff.
- `archiveAt: '2027-06-01T00:00:00-04:00'` means June 1, 2027 at midnight in Boston/New York, equivalent to `2027-06-01T04:00:00Z`. The commitment therefore ends after May 2027.
- `mode: 'archive'` permits an earlier conclusion through one configuration change. Setting mode back to `active` after the cutoff does not restart programming because the date guard still applies.
- The listing calls the shared state using the request-time clock. Workshop details use the same request-time clock and also respect each event's end time. The archive transition does not depend on a scheduled publishing job.
- Archive mode removes the upcoming-program/calendar surface and new-program speaker/collaboration/sponsorship invitations while retaining historical recaps, recognition, educational summaries, and founder/media contact. It does not imply continuing events or a recurring maintenance obligation.
- Both workshop URLs and their canonicals remain permanent. Historical Luma listings remain references. New registration actions and open-event structured offers use `https://lu.ma/applied-ai-in-practice`.
- `organizationLinkedInUrl` remains `null` until the organizational URL is verified; the separate Company Page workstream is outside this release.

Changing configuration is a source change: validate it, prepare a candidate, and use the same explicit production-approval process. The automatic date transition needs no future configuration edit while the accepted request-time code remains deployed.

## Candidate checks and review evidence

Run the repository's required commands on the exact candidate inputs:

```bash
npm run lint
npm run typecheck
npm test
git diff --check
```

`npm test` builds the Vinext application and runs `tests/*.test.mjs`, including built-worker route tests. Use Node compatible with the repository's `>=22.13.0` requirement and its locked dependency set. Retain command outcomes, the tested commit, and any limitations in the release receipt; this document does not claim checks have passed merely because they are listed. The final standard test runner stalled after its last rendered-HTML assertion; two fresh serial runs (`node --test --test-concurrency=1 tests/*.test.mjs`) completed with all 71 tests passing against the latest build. The runner exit delay remains unverified and is recorded in the receipt.

Review existing route preservation, completed-event behavior, the New York archive boundary, manual archive behavior, structured Article/Event/BreadcrumbList identities, canonicals, sitemap/robots, registration destinations, and privacy protections. Verify original monogram bytes, publication permissions, responsive rendering, keyboard/zoom/reduced-motion behavior, image/font loading, and calendar fallback in the candidate preview. Keep screenshots and the browser report separate from the HTTP-only production baseline audit.

The source currently permits indexing: `app/robots.ts` allows all crawlers and declares the production sitemap; the inspected layouts contain no preview-specific `noindex` guard. A preview URL or production canonical alone does not prove preview indexing is blocked. Inspect any actual preview's access controls, response headers, and metadata before describing it as private or non-indexable. Preserve production indexing and canonical behavior. Analytics already restricts collection to the production hostnames, so candidate previews should not be treated as measured production traffic.

GSC Wizard reports remain unavailable because the connected account returned `subscription_required`. Complete technical SEO checks without purchasing a subscription or inventing Search Console, field-performance, or traffic data. HTTP timing samples and browser lab checks are different evidence from field Core Web Vitals.

Publication boundaries remain in force: no unapproved slides, video, headshots, event photographs, recordings, or institutional logos; no unsupported sponsorship/endorsement or impact claims. Keep dated registrations, unique registrants, attendance, waitlists, and learning outcomes distinct. Do not add an organizational LinkedIn URL until verified.

## Package and save without publication

Use the existing Sites workflow and project. Do not create another repository, website, project, deployment environment, or audience. The selected executor did not have the packaged Sites helper scripts at preflight, so any equivalent ordinary Git/build/archive procedure must preserve the same verified project, source commit, build output, and native archive contract. Do not use a source-only version as if it contained the matching deployable artifact.

1. Refresh the existing site's state and compare the current production/source heads with this receipt. If another change landed, reconcile it and validate the resulting candidate before release.
2. Finish all scoped edits and record the candidate commit. Keep credentials out of shell arguments, repository files, artifacts, logs, and public documentation. For `work_proxy` credentials, use the returned repository URL and supplied authentication mechanism; do not invent an auth header.
3. Build/package the exact candidate using the supported Sites source workflow when available. Preserve `.openai/hosting.json`; the Worker build must retain `dist/server/index.js` with the required `fetch` handler. Keep source and built output matched. Exclude credentials, `.git`, dependency caches, runtime data, and unrelated private audit records from the deployment artifact.
4. Retain the workflow's verified project ID, source commit SHA, archive descriptor, and artifact hash. Confirm they match the tested candidate. Keep that archive unchanged until saving succeeds.
5. Call `save_site_version` for `appgprj_6a77ef93ffe481918671673f4ff051da` using the matching source commit and accepted archive. This is the save-only step. Record the returned saved version ID and use that existing version if resuming.
6. Present the working preview, candidate source/artifact, validation evidence, media-permission boundaries, and exact rollback target. Obtain explicit approval before calling a deployment/publish tool. Do not call `save_version_and_deploy_private`, `deploy_site_version`, or another publishing operation during the save-only stage. Do not republish an archive to refresh a preview without checking what that operation does.

Synchronizing `AjaneeI/portfolio` can be reviewed separately; record its PR/merge SHA independently. A mirror update does not authorize or perform production publication.

## Production deployment after explicit approval

Refresh project ownership/audience, current production version, source head, and candidate saved-version state immediately before deployment. Resolve intervening changes and confirm that the approved artifact is still the tested artifact. Preserve the existing public audience and domain configuration. Deploy the exact saved archive-backed version through the existing Sites project's supported native deployment operation; do not create a new version or a duplicate deployment when the matching one already exists.

Record the returned version and deployment IDs. Poll deployment status only while pending, building, or publishing; stop on a terminal result. A failed or uncertain result is not permission to publish a different artifact. After a verified successful deployment, inspect the live series and recap URLs, monogram/media, navigation, registration links, metadata, and indexing behavior; record the verification limits. Keep the approved source SHA, saved version, deployment ID, literal production URL, and final check evidence together in the receipt. Append status to the existing project history through the authorized project-owner workstream; do not replace prior decisions.

## Rollback

The known baseline rollback target is saved Version 68:

```text
appgprj_6a77ef93ffe481918671673f4ff051da~appgver_9db7da70d1e88191b09e0b6e546f8fa8
```

Its source is `1083bfdfb42f2efdeb13981859e8a46d2933a9bb`; the corresponding known successful deployment is `appgdep_6b10779e4ac48191a71e71cb52c49cf4`. The deployment ID is historical evidence, not the saved-version argument for a rollback.

Before rollback, inspect the current published version and all intervening changes. Use this exact baseline only if restoring it will not discard unrelated accepted work. If production changed after the baseline, identify the latest accepted pre-release version or prepare a narrowly scoped reversal, and validate that choice. Preserve domain/DNS, audience, project ID, account permissions, analytics identity, and unrelated portfolio content. Do not delete historical versions or use force-push as a hosting rollback.

Redeploy the accepted previous archive-backed saved version through the existing project's native deployment operation under explicit production authorization. Record the rollback deployment ID and terminal status. Recheck the original routes and critical behavior, and document both the reason and observed result. Repository or GitHub-mirror reversion alone does not roll back the live site.

## Current verification limits

After the user authorized the preview authentication origin, browser QA completed against the same Cloud checkout on port 3000 through its local app route; no sign-in or credential entry was needed. Desktop 1440×796, mobile widths 320/390, and intermediate widths 601/780 showed no clipped visible text. Mobile menu keyboard navigation, the skip link, resource-to-topic links, breadcrumbs, founder work/résumé links and back-to-top navigation worked. The original AP image and scoped fonts rendered correctly; the homepage retained Georgia. Both completed workshops showed ended status without registration actions. The live calendar rendered “No Upcoming Events” and retained the canonical direct fallback. At actual 200% browser zoom, content reflowed without clipped text. Reduced-motion emulation removed smooth scrolling and AP transforms. QA corrected a narrow-screen recap heading size and verified both recaps at 320px. Screenshots and detailed evidence accompany the release receipt. These checks are scoped browser acceptance evidence, not a full WCAG audit or field-performance measurement. Production remains unchanged.

The unchanged baseline lockfile has two open development-tool advisories from the required dependency audit: ESLint's overridden cross-spawn 7.1.0 (GHSA-w3gc-668g-rf8f, Windows command injection, high) and typescript-estree's minimatch 11.0.9 (GHSA-3924-r96c-gp9w, shared matcher cache weighting, low). No dependencies were introduced or upgraded in this content release. Audit results do not equal risk acceptance; assess compatible patched versions in a separately authorized dependency change.
