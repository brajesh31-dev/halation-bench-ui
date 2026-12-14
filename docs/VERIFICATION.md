# Verification

```sh
npm test
npm ci
npm run build
npx playwright install chromium # only if Chromium is not installed already
npm run test:browser
```

Use `CHROMIUM_BIN` to select an existing executable. Set `HALATION_EVIDENCE` for screenshots in a separate folder. The offline suite packs and independently installs each component plus the umbrella, then checks registered tags. The browser suite checks the real gallery and isolated sources, native keyboard, mouse preview/cancel/commit, mobile touch cancellation and release, cropping and clipping, and reduced-motion geometry. It does not establish cross-browser or accessibility certification.
