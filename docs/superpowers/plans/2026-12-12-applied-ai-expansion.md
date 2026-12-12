# Applied AI in Practice — implementation plan

Approved in the Codex conversation on December 12, 2026. Implement with the existing Sites project and source repository; production deployment requires explicit approval after the working preview and checks.

## Goal and authority

Expand `/events` and the two existing workshop URLs into a credible founder-led education series and permanent archive, preserving the engineering portfolio. The supplied assignment and latest approved Notion charter, brand, requirements and decision register control this implementation. Historical proposals remain history.

## Baseline

- Existing Sites project: `appgprj_6a77ef93ffe481918671673f4ff051da`.
- Production Version 68: `1083bfdfb42f2efdeb13981859e8a46d2933a9bb`; deployment `appgdep_6b10779e4ac48191a71e71cb52c49cf4` succeeded.
- GitHub mirror main: `141285cdb2ea9ff2005af6d5ab0a4883728ce13b`; relevant source blob IDs match Sites. GitHub checks do not deploy.
- Work on `feat/applied-ai-series-expansion`; no auto-publication or production calls.

## Tasks

1. Add shared series configuration and request-time active/archive lifecycle. Default cutoff June 1, 2027 midnight America/New_York, with a manual early archive override. Test the boundary and existing workshop expiry.
2. Extend typed workshop data and shared detail rendering into factual recaps in place, with historical Event, Article and BreadcrumbList data. Keep pending materials excluded and publication dates honest.
3. Expand `/events` into consolidated identity, calendar, archive, recognition/impact, founder, resources and inquiry sections. Reuse the original AP image and scope reconciled plum/lavender/cream and Cormorant/Inter styles to series routes. Preserve shared portfolio navigation and existing engineering emphasis.
4. Reuse privacy-conscious analytics; add bounded portfolio-navigation and series inquiry categories without personal data. Preserve GPC, production host restriction, sanitized URLs and archived registration suppression.
5. Run required repository checks and browser QA, retain desktop/mobile screenshots, create a working owner preview and complete audit/brand/permissions/release documentation. Append implementation status to the existing Notion hub without replacing history.

## Interfaces and constraints

- `series-config.mjs` exports `series` (name, descriptor, tagline, founder, calendarUrl, nullable organization LinkedIn URL, mode and archiveAt) and `getSeriesState(now, config)` for all series surfaces.
- Workshop records remain keyed by existing IDs; optional recap/resource data must not expose private evidence or unauthorized downloads.
- New registration CTAs use `https://lu.ma/applied-ai-in-practice`; historical Luma event links remain secondary references.
- Archive mode removes upcoming programming and new-program speaker/sponsor solicitation; retains recaps, recognition, authorized resources and founder contact.
- Exact descriptor: Independent, founder-led experiential AI education series.
- Exact tagline: Bridging AI education and industry practice.
- Founder: Ajanee Igharo — Founder & Series Lead.
- Original monogram bytes unchanged. Fonts apply around the raster artwork; never reconstruct it. Lavender on cream is decorative, not readable body text.
- Registration snapshot is explicitly December 2 across the two December workshops: 120 going, 80 waitlisted, 200 active RSVPs, 167 unique registrants. No attendance or learning outcomes inferred.
- No public slides/video/headshots/photographs/logos without permanent-public-use authorization. No follow-ups, purchases, new hosting project, account changes or LinkedIn Company Page work.

## Verification and release

Run required lint, typecheck, build/test and audit. Verify all original routes, canonical URLs/schema and calendar fallback; event end and archive cutoff; privacy protections; accessible responsive layouts, keyboard, zoom, reduced motion, images and fonts. Compare preview with baseline. GSC reporting is unavailable because the account requires a subscription; technical SEO still completes. Prepare the candidate commit/artifact and rollback instructions before requesting production approval.
