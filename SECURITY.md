# Security 🔐

Use [private vulnerability reporting](https://github.com/brajesh31-dev/halation-bench-ui/security/advisories/new) to report a suspected vulnerability, an unexpected executable in an archive, a compromised asset, or a leaked credential. Do not post exploit details, secret values, private proof artwork or registry headers publicly. Identify the exact tag, distribution channel, file or module, observed impact, and a minimal safe description using a sample plate. If a credential may have been exposed, revoke it through the issuer before treating removal from source as a fix.

## Project boundaries

Halation Bench is a static demonstration and a set of browser modules. The existing proof controls do not implement uploading or remote storage. A host that adds persistence or image uploads is responsible for its own data validation, authorization, retention and content handling. Only trust an artifact from a known tag and verify its checksum. Keep GitHub Packages read credentials with the consuming tool rather than in scripts, URLs or committed configuration.

## Maintenance checks

Review Dependabot, code scanning and secret scanning alert views and the repository malware check separately. Read the results for the correct source revision; a green build or lack of open issues is not a substitute. Preserve scope-specific credentials and only approved permissions in release jobs. The [dependency policy](docs/DEPENDENCY_POLICY.md) documents local install boundaries and the [release guide](RELEASE.md) describes artifact verification.

The published stable line is the best reproduction baseline. If you find a problem on main only, provide that commit instead of attributing it to a released version. Public npm publishing is separate.
