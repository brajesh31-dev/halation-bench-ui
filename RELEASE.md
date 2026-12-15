# Verify a Halation Bench release 📦

Treat maintenance on main, publication of a Git tag and installation from a registry as three different operations. A site can deploy ahead of a tagged package. The existing [v1.0.0 release](https://github.com/brajesh31-dev/halation-bench-ui/releases/tag/v1.0.0) is not retroactively rebuilt or republished.

## Before any authorized new publication

1. Freeze the exact source revision and ensure CI, CodeQL and content security passed on it. Check native alert panels, genuinely resolve relevant PRs and issues, and preserve unique work before considering branch cleanup.
2. Run the package contract tests, build with the revision marker, and test the built gallery, three standalone routes, and integration fixture. Confirm Pages serves the expected marker and representative exact bytes.
3. Validate every pack's export paths, license presence and offline install against intended elements. Inspect the source archive before attaching it. Never include credentials or local evidence screenshots containing private material.
4. Verify the immutable tag and checksum manifest. Match GitHub Release asset hashes to fetched bytes and make sure every expected archive is covered.
5. Only after the tag and archive check, use the scoped GitHub Packages workflow if authorized. Verify returned integrity and an authenticated installation. Check the tag-backed CDN separately. GitHub Packages is not public npm.

An archive published under a version is not silently replaced. If released behavior needs a change, document the impact and make a new version after its own checks. For this maintenance, leave every known package and tag unchanged. Public npm is managed by the owner.
