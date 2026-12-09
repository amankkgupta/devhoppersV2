---
name: verify-site
description: Verify DevHoppers after a site change or before releasing the static build.
disable-model-invocation: true
---

1. Run `npm run lint` and `npm run build` from the project root. Report failures as verification failures, not passes.
2. If browser access is available, serve the production build with `npm run preview`. Check the affected sections at mobile and desktop widths. Check section navigation and keyboard focus if those areas changed. If browser access is unavailable, report that visual checks were not run.
3. For a release check, verify that the contact link opens a `mailto:` URL with the confirmed public address. If `company.email` in `src/content/company.ts` is unset, flag it as a release blocker rather than guessing an address.
4. Summarize what passed, failed, or was skipped. Do not deploy as part of verification.
