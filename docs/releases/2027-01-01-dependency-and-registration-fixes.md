# Dependency and registration measurement fixes — January 1, 2027

The full production-and-development dependency audit on the v78 source reported nine vulnerable package entries. The paths originate in build/development tooling; this is not evidence of exploitation of the public site. Update compatible resolved versions without downgrading the framework or suppressing the audit.

| Package | Before | After |
| --- | --- | --- |
| ws | 8.23.0 | 8.23.4 |
| cross-spawn | 7.1.0 | 7.1.1 |
| js-yaml | 4.3.2 | 4.4.0 |
| minimatch (TypeScript ESLint path) | 11.0.9 | 11.0.33 |
| @isaacs/nonrecursive-glob-match | 1.1.0 | 1.1.15 |
| brace-expansion (minimatch dependency) | 5.0.13 | 5.1.6 |
| semver (6.x path) | 6.3.1 | 6.3.2 |

The existing ws and cross-spawn overrides move to patched releases. Other changes stay within the parent packages' declared compatible ranges. The satori/fflate compatibility override and the application's direct framework versions are preserved. Audit source: npm registry advisory report on source c0464a0d57b1cb72ed3149a9db8b9f50712aff0a. Original lockfile SHA-256: fcb0a6e02a8b9d4b2128e927e03d0f0db859b09f5cb01b8be40e90aba093542e; patched lockfile: 89f635b60ba1e015b9bbc4f57609545c4de0affccecfac6021b81dd21c0794d5.

The Moore event's registration link on `/events` now carries the same bounded registration-intent attribute as its homepage equivalent. Both point to the canonical series calendar. Existing analytics distinguishes these intent clicks from calendar browsing; neither event proves completed registration. No new analytics payload or visitor information is introduced.

Verification: the rendered-worker regression first failed specifically for the missing `/events` registration attribute. After correction, lint, typecheck, production build and all 79 tests passed. `npm audit --include=dev` reports zero vulnerabilities. Focused legitimate-use checks passed for YAML, semver, glob matching, subprocess execution and a local WebSocket echo. The audit's affected-range check is the security verification substitute; no exploitability or absence-of-exploitation claim is made.

Review context: https://github.com/AjaneeI/portfolio/pull/21. Both Codex and CodeRabbit identified the analytics marker. CodeRabbit also identified a `.ts` data import in the tests that depends on default Node type stripping, unavailable on the declared Node 22.13 minimum. The test command now enables type stripping explicitly, preserving that minimum and the application's source modules. The failure was reproduced with stripping disabled. Publication and mirror identifiers are recorded in the canonical Notion release log after deployment. Restore an accepted prior Sites version for rollback only after checking subsequent changes; restoring old dependencies reintroduces the audit alerts.
