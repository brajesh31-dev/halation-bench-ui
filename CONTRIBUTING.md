# Contributing to Halation Bench 🧪

## Start with a proof, not a patch

Open the live gallery, reproduce the issue in the appropriate standalone route, and compare it with the [documented contract](docs/API.md). State whether this is a rendering problem, a value problem, or a host integration problem. Timing matters particularly on the comparison plate: a pointer preview should be visible immediately without replacing the last accepted seam. No field test needs a private print, camera or external service.

## Reproduce locally

Use Node 22 or newer. Run these commands from the checkout.

```sh
npm ci --ignore-scripts
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

If Chromium is already installed, set `CHROMIUM_BIN` to its executable instead. The browser suite serves the built site on loopback. For manual work, serve the checkout over HTTP rather than opening pages as `file://`. Check the gallery, the affected independent route and the [proof ticket](examples/proof-ticket/index.html). Make sure your feature works at a narrow viewport as well as at desktop size.

## What to verify by control

| Surface | Expected behavior |
| --- | --- |
| Registration Compare | Dragging reveals another portion of the plate without publishing committed state; pointer release commits once; Escape or a canceled touch restores the previous proof. Verify native keys and both motion settings. |
| Density Wedge | Exercise min/max and at least one middle value. Check the written clipping readout as well as the visible sample and confirm keyboard access. |
| Crop Mask | Exercise all formats, including portrait and standard. Check that the selection, output and visible mask describe the same format. |
| Host proof ticket | A committed event changes its readout. A direct value restore is silent and the host updates once. The host must not need a shadow selector to assemble the ticket. |
| Standalone package | Pack and install offline. Verify the intended tag registers, without silently importing other plates. |

Do not change the original art, control mechanics, export names or event contracts to accommodate a demo. If a behavior change is necessary, name it explicitly and pair it with a test that fails without the fix. Keep new art local and follow the [asset pipeline](docs/ASSET_PIPELINE.md).

## Change and review

1. Update the relevant test or document the existing contract if it was unclear.
2. Keep one changed file per meaningful commit. Do not use empty commits or overwrite release tags.
3. For public behavior changes update the API, quickstart example, and changelog where appropriate. Keep new Markdown linked from the [docs index](docs/README.md).
4. Document local checks, distinguish manual spot checks from automation, and include the reduced-motion results for motion changes.
5. In your PR, name the affected route and package, list any compatibility risks, and preserve licensing. Do not paste credentials, private proofs, or user data.

The [release guide](RELEASE.md) separates hosted verification, artifact verification, and publication. A contribution must not invoke a publish workflow merely to prove a local change works. Use [Support](SUPPORT.md) for issue routing and [Security](SECURITY.md) for private reports.
