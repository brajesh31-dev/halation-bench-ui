# Halation Bench UI

![Original safelight plate and hand-drawn cinema proof](docs/hero.svg)

**Three working Web Components from a fictional cinema print bench.** Compare a rough proof with a registered print, inspect a nine-step density wedge, or mask a centered 3:2 master to a different output ratio. All artwork is original vector line art. The code makes no claims about real film processing.

[Live gallery](https://brajesh31-dev.github.io/halation-bench-ui/) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](ACCESSIBILITY.md) · [Release guide](RELEASE.md)

[![Live bench](https://img.shields.io/badge/GitHub%20Pages-print%20bench-723f48)](https://brajesh31-dev.github.io/halation-bench-ui/) [![GitHub release](https://img.shields.io/github/v/release/brajesh31-dev/halation-bench-ui)](https://github.com/brajesh31-dev/halation-bench-ui/releases) [![MIT](https://img.shields.io/badge/license-MIT-cd986d)](LICENSE)

## Contents

- [🎞️ Tools](#tools)
- [⚡ Quickstart](#quickstart)
- [Install from GitHub Packages](#install-from-github-packages)
- [Technical docs and community](#technical-docs-and-community)

## Tools

| Tool | Standalone entry | Package name |
| --- | --- | --- |
| Registration comparison | [Demo source](registration-compare/index.html) | `@brajesh31-dev/halation-bench-ui-registration-compare` |
| Density wedge | [Demo source](density-wedge/index.html) | `@brajesh31-dev/halation-bench-ui-density-wedge` |
| Crop mask | [Demo source](crop-mask/index.html) | `@brajesh31-dev/halation-bench-ui-crop-mask` |

## Quickstart

Serve from the checkout with `python3 -m http.server 8080` and open `http://localhost:8080/`. Drag the seam on the work surface or adjust the labeled native range with arrow keys. A drag previews changes; only release commits. Escape or lost/cancelled contact restores the committed seam. Reduced motion retains the same result without movement and safelight response.

Import the desired module, then insert the element:
```html
<script type="module" src="./registration-compare/registration-compare.js"></script>
<halation-compare></halation-compare>
```

Try the [proof ticket integration](examples/proof-ticket/index.html) to see a committed seam and crop choice together. A pointer draft never becomes a saved ticket. See [API and interaction](docs/API.md), [accessibility](ACCESSIBILITY.md), [verification](docs/VERIFICATION.md), and [integration links](llms.txt). There are no runtime dependencies. Use `npm pack ./registration-compare` to make a local archive independently of any hosted channel.

## Install from GitHub Packages

Authenticate the `@brajesh31-dev` scope for GitHub Packages and select the surface that you need:

~~~sh
npm install @brajesh31-dev/halation-bench-ui-registration-compare
npm install @brajesh31-dev/halation-bench-ui-density-wedge
npm install @brajesh31-dev/halation-bench-ui-crop-mask
~~~

The umbrella `@brajesh31-dev/halation-bench-ui` registers all three. The original [v1.0.0 release](https://github.com/brajesh31-dev/halation-bench-ui/releases/tag/v1.0.0) contains four tarballs, a source ZIP, and checksums. Its scoped GitHub Packages and tag-backed delivery were verified independently. Pages follows its own exact source marker; public npm is separate. In a server-rendered app, import the module on the client.

Original work by Brajesh Kumar, under the [MIT License](LICENSE).

## Technical docs and community

The [docs index](docs/README.md) links [Quickstart](QUICKSTART.md), [proof calculations](docs/PROOF-CALCULATIONS.md), original [design layers](docs/DESIGN_SYSTEM.md), and [Integration](docs/INTEGRATION.md). Read [Contributing](CONTRIBUTING.md), [Code of Conduct](CODE_OF_CONDUCT.md), and [Support](SUPPORT.md) before filing an issue. Use [Security](SECURITY.md) for private disclosures. The [notice](NOTICE) covers original attribution. See [Privacy](PRIVACY.md) and [Limitations](DISCLAIMER.md) for host use.
