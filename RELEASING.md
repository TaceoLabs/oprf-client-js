# Releasing

Releases are driven by [release-please](https://github.com/googleapis/release-please) (config in
`release-please-config.json`, current versions in `.release-please-manifest.json`). Publishing to
npm runs from the same workflow once a release is created.

Three packages are released: `@taceo/poseidon2`, `@taceo/oprf-core` and `@taceo/oprf-client`.
`@taceo/oprf-example` is private and not released. Each release-please `component` must match the
full scoped package name so that tags look like `@taceo/poseidon2@0.3.0`.

## How versions are chosen

Commits on `main` must follow [Conventional Commits](https://www.conventionalcommits.org/), with
the package name as scope (for example `feat(poseidon2): ...`). Release-please attributes a commit
to a package by the files it touches. While the packages are pre-1.0, `feat` bumps the minor
version, `fix` bumps the patch version, and a breaking change (`feat!:`, `refactor!:`, ...) also
bumps the minor version. `chore` and `ci` commits are left out of the changelog. When a package is
bumped, the `node-workspace` plugin also bumps the packages that depend on it.

## Cutting a release

1. On every push to `main`, `.github/workflows/release.yml` opens or updates one release PR
   (`chore: release ...`) that bumps the `package.json` and `CHANGELOG.md` of every affected package.
2. Review the proposed versions and changelogs. Wrong bump? Fix the commit type, or add a
   `Release-As: X.Y.Z` footer to a commit on `main`.
3. The release PR is opened with a GitHub App token, so `ci.yml` runs on it. If GitHub prompts
   for it, select **Approve workflows to run**. If no CI run appears, close and reopen the PR.
   Wait for the `ci` check to pass before merging.
4. Merge the release PR. The `release-please` job then creates one tag and GitHub Release per
   bumped package, and the `publish` job of the same run publishes them to npm.

## Publishing to npm

Publishing is automatic and uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers)
via OIDC, so no token is stored. When the `release-please` job created releases, the `publish` job
builds, lints and tests the repository and runs `pnpm -r publish`. It publishes every public
workspace package whose version is not on npm yet, in dependency order (Poseidon2, then core, then
client), and replaces `workspace:*` dependencies with exact versions.

If the job fails, check what reached npm (`npm view @taceo/poseidon2 versions`), fix the cause and
rerun the failed `publish` job. Versions already on npm are skipped, so the rerun publishes the
rest. A rerun uses the original commit and workflow revision, so if the fix requires changing the
released source or the workflow, cut a new release with that fix.

If the `release-please` job fails on the run of the release PR merge, rerun that job before
anything else is pushed to `main`. Otherwise the next push's run creates the releases at the
merge commit but publishes its own, newer commit under those versions.

For a manual recovery, check out the release tag and publish that package from there. The tag is a
detached checkout, so pnpm's branch check is skipped.

```sh
git fetch --tags && git checkout @taceo/poseidon2@X.Y.Z
pnpm install --frozen-lockfile
pnpm build && pnpm test
pnpm --filter @taceo/poseidon2 publish --access public --no-git-checks
```

## One-time repository setup

Before the first release-please run, backfill the missing `@taceo/poseidon2@0.2.1` Git tag at
`ebad1cf167ff6fdb67f1cc723129f6a1bfa8a352` so the first changelog comparison link resolves.
This commit introduced 0.2.1 and matches the published manifest and source map contents.
Create only the Git tag. The package is already on npm and needs no new GitHub Release.

The release PR and tags are created with the `RELEASE_PLZ` GitHub App, so that CI runs on the
release PR. The app must be installed on `oprf-client-js` with contents and pull-requests write
access, and the `RELEASE_PLZ_APP_CLIENT_ID` variable and `RELEASE_PLZ_APP_PRIVATE_KEY` secret must
be available to this repository.

Register the trusted publisher on npmjs.com for each of the three packages: package > Settings >
Trusted Publisher > GitHub Actions, organization `TaceoLabs`, repository `oprf-client-js`, workflow
`release.yml`.
