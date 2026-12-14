![Halation Bench safelight plate with a hand-drawn cinema proof](docs/hero.svg)

# Halation Bench UI

Three independent browser components styled as cinema print-room instruments. Compare a rough proof with a registered print, inspect a nine-step density wedge, or mask a centered 3:2 master to a different output ratio. All artwork is original vector line art. The code makes no claims about real film processing.

| Tool | Standalone entry | Package name |
| --- | --- | --- |
| Registration comparison | [Demo source](registration-compare/index.html) | `@brajesh31-dev/halation-bench-ui-registration-compare` |
| Density wedge | [Demo source](density-wedge/index.html) | `@brajesh31-dev/halation-bench-ui-density-wedge` |
| Crop mask | [Demo source](crop-mask/index.html) | `@brajesh31-dev/halation-bench-ui-crop-mask` |

Serve from the checkout with `python3 -m http.server 8080` and open `http://localhost:8080/`. Drag the seam on the work surface or adjust the labeled native range with arrow keys. A drag previews changes; only release commits. Escape or lost/cancelled contact restores the committed seam. Reduced motion retains the same result without movement and safelight response.

Import the desired module, then insert the element:
```html
<script type="module" src="./registration-compare/registration-compare.js"></script>
<halation-compare></halation-compare>
```

See [API and interaction](docs/API.md), [accessibility](ACCESSIBILITY.md), [verification](docs/VERIFICATION.md), and [integration links](llms.txt). There are no runtime dependencies. Pack each package locally without a registry, e.g. `npm pack ./registration-compare`; names above do not imply live publication.

Original work by Brajesh Kumar, under the [MIT License](LICENSE).
