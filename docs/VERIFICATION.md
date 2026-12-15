# Verification ✅

Use the same source revision for local results and hosted checks. Commands below build the Pages allowlist first so paths, docs and browser tests exercise what gets deployed rather than relying on source-only files.

```sh
npm ci --ignore-scripts
npm test
npm run build
npm run test:browser
npm audit --audit-level=high
```

Set `CHROMIUM_BIN` to an installed Chromium or install a Playwright Chromium with `npx playwright install chromium`. Set `HALATION_EVIDENCE` to save original-control screenshots in a separate location, not in the release archives.

| Layer | Evidence |
| --- | --- |
| Package | Independently pack and install each control and the umbrella offline; check intended registration and expected license files. |
| Docs | Resolve relative Markdown links and README anchors, verify equivalent AI-reader indexes, and make sure all key guides are deployed. |
| Original browser experiences | Test native keyboard, pointer preview/cancel/commit, density extremes, crop selection, narrow touch cancellation and reduced-motion geometry. |
| Host integration | Confirm the ticket uses accepted values, not draft frames; verify keyboard and cropping, silent restore and phone-width layout. |
| Hosted | Inspect the exact revision's checks, Pages marker, actual samples of deployed files, native security findings and open issue/PR state. |
| Existing release | Compare each GitHub Release asset to the existing SHA256 evidence; inspect license-bearing archive contents. Do not rewrite the tag. |

Browser checks are not cross-browser certification. Record browser and input test evidence separately for additional environments. Keep status and results revision-bound; documentation or fixture improvements on main do not turn into a package update.
