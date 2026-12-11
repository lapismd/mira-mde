# Specification Governance

Existing dependency version updates and lockfile refreshes MAY omit canonical
edits for every author on PRs and main. Complete before/after content determines
the exemption; implementation, scripts, identities and dependency scope changes
retain mapped requirements. Functional, audit, packaging and release gates remain
required. Manifests and lockfiles own current versions.

<!-- dependency-intake:framework-registry:start -->

Dependency versions and integrity are verified from manifests and lockfiles.
Routine version updates do not require changes to this specification contract.

<!-- dependency-intake:framework-registry:end -->

## Bounded dependency intake

### Shared development audit with no active exception

The source audit lane invokes the private source-distributed Lapis CI executable
at reviewed source `63e64958e9b271d36feba06a162ee02b079a3206`, with build scripts
disabled, Node24 and the exact caller pnpm version. Normal checks, CI and release
use this same lane; raw full and production evidence is retained independently.
The source-owned schema2 policy now carries the exact explicit-user HIGH
picomatch approvals recorded in
[the HIGH decision](../records/2026-11-18-development-high-decision.md).
Production findings and every unmatched full finding remain blocking. This
integration grants no publication authority beyond that exact temporary
development admission.

The shared evaluator enforces approved repository/dependency-source/manifest/lock,
path/version/severity, record, time and fresh official-registry constraints, then
rechecks immutable graph and decision evidence after collection. Full-source,
workspace-manifest and checker/test review hashes recorded in the proposal are
not additional runtime hash checks; the executable itself is commit-pinned.

The [development-audit proposal](https://github.com/lapismd/mira-mde/blob/main/docs/proposals/picomatch-development-2026-11-19.md)
recorded Mira's exact two-path HIGH findings and source review hashes before
activation. Its hashes remain review evidence for the recorded inventory. The
pinned shared checker enforces its specified source bindings only for those
explicit-user entries; the coordinator's separate approval cannot transfer here.

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MIRA-GOV-023 | Dependency automation MUST preserve the source-owned active root/registry map, independently verify compatible patches and manifest/lock/canonical closure outside bot exemptions, reject unsupported migrations, stale policy, immutable-version mutation and unrelated source changes, and retain the full audit, release and publication gates. |

The current external Lapis inputs are the Node-only specification validator and
Visual Delta development tools; internal Mira workspaces remain source-owned.
Normal check, aggregate specification and version preparation run the independent
guard before writer authority. Repository-owned QMD configuration supports local
lexical discovery without executing searches or downloading models in CI.
The exact two HIGH Changesets/picomatch findings are admitted only through the
explicit-user entries under [Mira48](https://github.com/lapismd/mira-mde/issues/48)
and the HIGH decision record. No other suppression is added, and package
versions, public exports and publication intent remain unchanged.

MIRA-MERMAID-006 qualification requires zero findings in both fresh packed production cohorts. The former exact Mermaid 11 KaTeX acceptance is retired for newly packed outputs; historical receipts remain historical. A genuine plugin patch Changeset records the changed public runtime dependency and preserves the normal version/publication gates.

Public asynchronous embed changes retain a packed declaration guard that accepts
the cancellation and cleanup contract and rejects invalid async results. The
full package-consumer lane qualifies all six public outputs; source, hosted CI,
publication and actual Lapis consumer evidence remain distinct.

The Canvas accessibility release candidate consumes one patch Changeset and
selects only @lapismd/mira 0.1.5. Exact-source artifact preparation, verification
and approval remain required before publication. Source and versioning PRs are
separate; preparing or merging source does not authorize registry publication.

Controlled-preview qualification records the exact MIRA-MD-026 regression in
the Mira source package before Canvas consumer acceptance. The standard
spec:search and spec:index aliases expose the existing validator; QMD remains
disabled by repository configuration and discovery reports its rg fallback.

<!-- dependency-automation-policy -->

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Functional checks remain required. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

After exact-source CI approval, the publisher explicitly disables inherited
npm dry-run configuration and records the CLI response. Registry integrity
remains the publication authority; successful process exit alone is insufficient.

Bundled inline-links coverage extends the comprehensive opt-in extension list
and the existing preview export checks under MIRA-GOV-012. It does not add a
publishable package or alter the six-package release graph. The catalog must
continue rejecting missing component exports and missing comprehensive imports.

Release CLI fixtures resolve the repository's Git store explicitly, including
Jujutsu workspaces, and use a commit ID as the base reference. They copy only
package metadata and use a controlled Changeset in a disposable fixture, so the
same reader test passes before and after versioning. They perform read-only Git
queries; release planning must not depend on a local named base checkout.

Wave 3 source preparation retains the six-package graph and existing Version
Packages pull request. Ordinary pushes maintain version proposals; manual
qualification prepares artifacts without publication. Only an explicit publish
dispatch and protected `MIRA_RELEASE_APPROVED_SOURCE` matching the artifact's
commit admit OIDC publication. Clear that variable after release. Missing or
stale approval fails before registry reads or uploads; immutable recovery and
all audit/package/browser gates remain required. Manual CI dispatch can qualify
the bot-maintained version branch without bypassing any product lane.
The user's 2026-10-21 instruction removes screenshot comparison from CI and
release qualification under MIRA-CAT-006. Workflow validation MUST reject its
reintroduction into ordinary CI, release, Pages or additional workflow files.
Static Storybook, interaction/accessibility, functional browser, package,
audit, protected publication and public-consumer gates remain required.
The cold-runner correction is consumed as public Visual Delta 0.0.9 with its
verified registry archive. It changes development tooling only and retains
MIRA-CAT-006/MIRA-GOV-010, the existing version proposal and separate baseline
approval. Owner publication and Mira functional consumer checks are distinct
evidence; screenshot comparison is not a required consumer gate.

Specification changes precede or accompany protected implementation changes.
The gate is intentionally package-aware: updating an unrelated chapter does not
satisfy a plugin or package contract change.

## Requirements

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MIRA-GOV-001 | `spec/src` Markdown MUST be canonical, indexed once by `SUMMARY.md`, link-valid, and buildable by mdBook.                                                                                                                                                                                                                                                                                                                                                                                                                  |
| MIRA-GOV-002 | Requirement IDs MUST be unique and each ID MUST appear in one or more verification evidence rows. Repository-owned configuration MUST map Mira paths, verification row multiplicity, states, and identifiers onto reusable shared validators.                                                                                                                                                                                                                                                                              |
| MIRA-GOV-003 | Protected implementation and configuration changes MUST update every chapter mapped by the repository's configured spec-first policy in the same logical change.                                                                                                                                                                                                                                                                                                                                                           |
| MIRA-GOV-004 | The local gate MUST inspect the current Jujutsu change; pull-request CI MUST compare the exact base and head revisions.                                                                                                                                                                                                                                                                                                                                                                                                    |
| MIRA-GOV-005 | Tests, generated output, visual results, and ordinary story assertions MUST NOT satisfy or spuriously trigger the specification-first gate.                                                                                                                                                                                                                                                                                                                                                                                |
| MIRA-GOV-006 | Shared governance tooling MUST have regression tests and MUST fail closed when it cannot determine a trustworthy change set.                                                                                                                                                                                                                                                                                                                                                                                               |
| MIRA-GOV-007 | Generated mdBook output MUST remain untracked.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| MIRA-GOV-008 | Package-boundary validation MUST reject unapproved public products, invalid dependency direction, legacy package imports, and leaked internal runtime references.                                                                                                                                                                                                                                                                                                                                                          |
| MIRA-GOV-009 | A protected public-package change MUST include a Changeset or an explicit empty Changeset, and the Version Packages workflow MUST preserve independent package versions and per-package changelogs. Release tests MUST prove Changesets can still read workspace YAML after workspace audit pins, without requiring a local `main` branch.                                                                                                                                                                                 |
| MIRA-GOV-010 | Stable npm publication MUST require an explicit manual publish dispatch, protected `npm-production` approval bound to the manifest's exact source commit, GitHub OIDC provenance, and a verified immutable artifact containing only exact unpublished package versions. Source pushes and qualification-only dispatches MUST NOT publish packages or create release tags.                                                                                                                                                  |
| MIRA-GOV-011 | Release automation MUST be retry-safe, normalize npm's scalar and single-result JSON integrity responses before exact comparison, fail closed on ambiguous responses, publish in dependency order, reject registry/version/integrity disagreement, create package-version tags and GitHub releases, and verify clean consumer installation and provenance without automatically unpublishing a release. Stable publication MUST move `latest` to the newly published highest version and MUST NOT create or retain `next`. |
| MIRA-GOV-012 | Every new public root component and shipped `--mira-*` token MUST be registered in the catalog contract, mapped to its canonical specification, and checked against package exports and source styles. The spec-first gate MUST reject implementation or catalog changes that omit any mapped chapter.                                                                                                                                                                                                                     |
| MIRA-GOV-013 | Repository agent guidance MUST resolve published LapisMD dependencies through npm semver ranges, keep external repositories outside this pnpm workspace, preserve portable published manifests, and route dependency defects to the owning repository before consuming a released version.                                                                                                                                                                                                                                 |
| MIRA-GOV-014 | GitHub workflows MUST use Node.js 24 and action majors whose JavaScript entrypoints run on Node.js 24. Ordinary pull requests MUST run spec-first against their exact base and head without forwarding a literal separator; the generated Changesets release pull request MAY skip source-change and release-intent gates already satisfied by its constituent source commits.                                                                                                                                             |
| MIRA-GOV-015 | Pull-request CI, normal checks, release revalidation and the release-workflow checker MUST require the source audit lane to collect complete raw full and production pnpm audits through the same reviewed immutable shared implementation. Production findings and every unmatched full finding MUST remain blocking; any exact development admission requires its own explicit source decision and enforced repository/source/manifest/lock/time/path bindings. Empty approvals MUST admit nothing.                      |
| MIRA-GOV-016 | A historical release source MUST be an immutable commit already merged into main, selected by a manual main dispatch and revalidated before publication. Build, manifest, package tags and dependency notifications MUST retain that exact source. The protected source approval and OIDC requirements remain mandatory.                                                                                                                                                                                                   |
| MIRA-GOV-017 | A historical release dispatch MUST provide an explicit set of exact package versions. Planning MUST reject any missing, additional or different version before protected publication. An empty selection MUST NOT authorize a historical release.                                                                                                                                                                                                                                                                          |
| MIRA-GOV-018 | Trusted publication MUST preserve GitHub's actual workflow identity for OIDC provenance. The approved product source and its checkout MUST use separate explicit context. Publishing, registry verification and package tags MUST run reviewed workflow tooling against that selected product context, without rebinding the publisher's GitHub SHA.                                                                                                                                                                       |
| MIRA-GOV-019 | Post-publication verification MUST retain complete npm signature evidence without a child-process output limit. A manual main recovery MAY verify an existing successful publication from its exact-source, digest-checked artifact and create matching release metadata only after clean installation and provenance pass. Recovery MUST NOT publish packages or request npm credentials.                                                                                                                                 |

The configured shared `spec:validate` command also enforces a one-to-one
relationship between every chapter link indexed by `SUMMARY.md`, raw Markdown
Storybook mirrors, and the internal-link registry. Mirror MDX files contain
composition only; they do not copy normative prose.

## Release preflight

MIRA-GOV-011 permits at most36 read-only registry visibility probes, ten seconds
apart, after an acknowledged publication. Missing metadata may exhaust that
bounded wait; conflicting integrity or unavailable evidence still fails. The
wait MUST NOT reissue publication or advance a dependent before exact integrity
qualifies. Failed-job recovery retains the original verified artifact.

MIRA-GOV-011/019 clean installation MUST use the source-pinned shared registry
readiness helper after existing source, tarball and independent registry
integrity checks. The entire selected package batch MUST retain exact versions
and SHA512 identities. Install-v1 observation and initial installation share
one300000ms deadline, with at most29 ten-second retry delays and per-attempt
fresh caches. The qualified npm12.0.2 default-peer profile MUST disable lifecycle
scripts and retain an explicit package lock. Only the shared exact-candidate
propagation/transient policy may retry; identity, integrity, authority, peer,
tool and unrelated failures MUST block. Missing shared setup MUST NOT fall back
to an unguarded install. Both normal verification and existing-publication
recovery MUST prepare the same immutable helper before verification. Exact
installed versions, complete signature audit output, original provenance,
source approval and release-metadata gates remain mandatory. This readiness
policy MUST NOT retry publication or change the36 publisher visibility probes.

MIRA-GOV-013 also governs release preparation and pushing: agents must inventory
all registered Jujutsu workspaces against the candidate, integrate relevant
unmerged work before versioning, and record any unresolved scope. Before each
push they must check open Dependabot pull requests, consolidate applicable
updates in one separate dependency-only pull request, validate and merge it,
and close only the superseded requests with a replacement reference. An empty
Dependabot queue requires a recorded check, not an empty pull request.

## Change map

Validation runner scripts, image recipes and local-artifact exclusions map to
the architecture and package chapters. Hosted workflows explicitly opt into
native execution, preserving the same specification and audit gates inside
Docker. Ignored validation reports are evidence, never canonical authority.

| Protected area                                                                  | Required chapter                               |
| ------------------------------------------------------------------------------- | ---------------------------------------------- |
| Mira controller, extension, CodeMirror, preview, and table source               | `editor-and-markdown.md`, `packages.md`        |
| Mira Editor and UI source                                                       | `mira-editor-and-frameworks.md`, `packages.md` |
| Framework adapters                                                              | `mira-editor-and-frameworks.md`, `packages.md` |
| Theme and shipped public CSS                                                    | `styling.md`, `packages.md`                    |
| AI plugin                                                                       | `plugins/ai.md`, `packages.md`                 |
| Mermaid plugin                                                                  | `plugins/mermaid.md`, `packages.md`            |
| Storybook infrastructure and catalog metadata                                   | `storybook-catalog.md`                         |
| Root architecture, workspace, build, package manifests, and dependency topology | `architecture.md`, `packages.md`               |
| Governance scripts, spec configuration, and CI workflows                        | `spec-governance.md`                           |

The protected governance set includes both the specification checkers and the
catalog/token checker. Changes to either cannot weaken or bypass the contract
without updating this chapter in the same logical change.

`pnpm packages:check` verifies the exact six publishable manifests, dependency
direction, stable Semantic Version metadata, Apache-2.0 license fields, private
adapter identities, curated export maps, and public source/build output. It
rejects legacy package imports, internal adapter or runtime imports, removed
public symbols, and removed CSS hooks. Boundary fixtures MUST declare the same
Apache-2.0 license metadata.

`pnpm packages:pack` is the corresponding built-artifact gate. It installs the
six tarballs as consumers see them, compiles adapter-specific fixtures, resolves
CSS exports, and rejects legacy or internal imports in packed output.
Its base Mira audit retains complete JSON evidence and rejects every finding.
Its six-product cohort likewise rejects every finding. The historical
2026-10-11 Mermaid acceptance is retired for newly packed output under
`packages.md`. Release-policy tests MUST reject every production advisory,
muted findings, failed commands and malformed or inconsistent audits.
Private math-build guards verify declared
external imports, bundled license notices, portable declarations and the clean
production graph. Their source map protects the build boundary under
MIRA-ARCH-039 and `packages.md`.
CI and release workflows MUST retain packed audit reports as downloadable
artifacts, including when a reported finding fails the gate.

The packed production compiler MUST enforce the exact, expiring Dnd diagnostic
acceptance in `packages.md`, with negative guards for every identity/content,
mode, count and date boundary. Raw warning receipts MUST survive failed builds
and be retained by portable validation. This does not waive runtime diagnostics
or any other required gate.
Workflow guards MUST also verify Chromium provisioning inside each independent
packed-host job, before its package validation command.

Changesets owns release intent and version/changelog mutation. Pull requests
that change a public product must carry either a version-bearing Changeset or an
explicit empty Changeset. Merging ordinary changes to `main` updates a single
Version Packages pull request; merging that pull request prepares one verified
artifact containing the selected package tarballs and manifest.

Publication is a separate job guarded by the GitHub `npm-production`
environment. It receives only the verified artifact, authenticates with npm's
GitHub Actions trusted publisher through OIDC, publishes in public-graph order,
and verifies exact-version installation and provenance before creating release
metadata. The first `0.0.1` publication is a one-time exception because npm
cannot configure a trusted publisher for a package that does not yet exist: the
workflow prepares and uploads the exact verified tarballs, then maintainers
publish them manually with the v1 staging tag before configuring trusted
publishers. Neither path automatically unpublishes.

The initial pipeline change carries an explicit empty Changeset so it can add
governance and packaging machinery without moving any first-release package
beyond `0.0.1`. Boundary regression tests accept later stable versions, reject
prereleases, and require every declared public graph edge to use
`workspace:~`.

Focused release tests cover registry selection, local-behind rejection,
artifact path and integrity validation, graph-ordered publication, safe reruns,
integrity response normalization and disagreement, scoped npm provenance PURLs, release-intent
classification, and package-version tag generation for every public Mira
package. Post-publish verification performs a clean exact-version install and
validates npm signatures plus SLSA provenance before the release notes command
may create commit-bound package tags and GitHub releases with npm, source,
changelog, verified-integrity, and commit metadata.

MIRA-GOV-019 permits verification-only recovery when publication succeeded but
later verification failed. Recovery validates the original manual main release,
its successful artifact and publisher jobs, the immutable artifact's run/source
identity and ZIP digest, and the product source's main ancestry. Current reviewed
tooling verifies that original artifact against the selected product checkout;
no package rebuild or publication occurs. Complete stdout and stderr are spooled
to files so large npm attestation responses cannot overflow a pipe buffer.

Pull-request CI runs the canonical specification and release-intent gates,
repository/package validation, `pnpm audit`, packed-consumer checks, a static
Storybook build, and focused browser acceptance. The release-workflow checker
requires the explicit `pnpm audit` step in addition to `pnpm check:all`. On
`main`, the Changesets action uses the GitHub API to maintain one Version
Packages pull request without receiving npm credentials. Release tests invoke
Changesets 3's Manypkg reader directly so pull-request checkouts without
a local `main` still prove `pnpm-workspace.yaml` parses after `js-yaml` audit
pins, which MUST stay on the requested major line. Both specification check
and validation enforce the same Markdown rules with `markdownlint-cli`; the
validator's supported structured check lane selects that runner without a
package patch or replacement validator. Only a commit with no pending Changesets advances to artifact
planning. Production publishing is the only workflow path that receives an npm
credential, and that credential is short-lived OIDC scoped by the
`npm-production` environment. It downloads the already verified artifact and
does not check out or rebuild package source after approval.

All repository workflows configure Node.js 24 and Node.js 24-compatible action
majors. The generated Changesets version pull request does not repeat
source-change governance; ordinary pull requests still compare their exact base
and head revisions through the validator's native argument parser.

Ordinary pull-request CI runs the Storybook interaction/accessibility suite
(`pnpm test:storybook`) as well as static Storybook browser acceptance
(`pnpm test:e2e`). These lanes remain separate from package tests and packed
consumer checks. Both test steps run after an earlier failure unless the job
was cancelled, so a failed interaction does not hide browser results. Local
qualification may be deferred explicitly to CI, but unrun and failing gates
must stay visible in the evidence record until CI reports their outcome.

Rename-aware working-copy validation evaluates both the removed and added path
of a Jujutsu or Git rename. Consolidating a protected workspace therefore
requires every chapter mapped to its former subsystem and its new public
package destination; a move cannot bypass spec-first enforcement.

The catalog checker scans shipped CSS, Svelte, TypeScript, and JavaScript style
sources for public `--mira-*` references. Any internal layout-only variable
must be explicitly allowlisted and regression-tested rather than silently
omitted from the public token registry. It also cross-checks every `ui-*`
catalog family against the rendered primitive story module so exported UI
families cannot remain metadata-only. Newly exported compound families, such as
Popover, MUST be registered as public subpath surfaces and represented by a
focused story before the catalog gate passes. The same checker discovers every
first-party `mira-plugin-*` package and requires the comprehensive demo to import
it alongside Mira's enumerated opt-in authoring extensions and both contextual
toolbars.

## Agent workflow

1. Inspect Jujutsu status and preserve unrelated work.
2. Read the mapped chapter and requirement IDs.
3. Update requirements and verification before or with implementation.
4. Add focused unit, story interaction, browser, or visual evidence.
5. Run `pnpm spec:check` plus boundary-appropriate validation.
6. Commit the verified logical slice with a review-quality message. This is a
   standing request; do not wait for the user to ask.

A maintenance publication may select an older merged main commit after main
has advanced to a separately versioned release. Its dispatch names the exact
source and package versions, revalidates that source, and retains protected
source approval. The workflow's own revision and the released source are
distinct; the source-specific plan, artifact and notifications use the latter.

## Version pull request authority

| ID           | Requirement                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MIRA-GOV-020 | The version job MUST mint a disposable existing-App token only on canonical main pushes, scoped to this repository and contents/pull-request writes, and pass it as the sole Changesets credential. Its workflow token MUST be read-only, checkout MUST disable persisted credentials, and versioning MUST preserve the existing recipe and GitHub API commits without creating GitHub releases.                |
| MIRA-GOV-021 | Before version-job App minting, canonical main pushes MUST pass a reviewed pinned shared guard against source-owned CLI3, pnpm, config, formatter, workspace-policy and helper bindings. The existing command, Changesets no-op outputs and manual artifact path MUST remain unchanged; the guard MUST NOT replace formatting policy or install another runtime.                                                |
| MIRA-GOV-022 | Completion hints MUST use completed workflow_run events for the exact reviewed CI, Storybook Pages, public release and verification-recovery names, delegate to one pinned coordinator/ref, and grant only contents/Actions/PR reads with the named existing App key. The caller MUST NOT execute candidate code, inherit secrets, recurse or cancel independent wake-ups; existing gates remain authoritative. |

The source-owned `.github/versioning-runtime.json` maps to this chapter with
workflow sources. MIRA-GOV-021 keeps source qualification separate from actual
whole-recipe proof; MIRA-GOV-022 verifies current source before notification
App minting and again before dispatch. Neither changes activation or admission.

The December 2026 audit refresh updates only the recorded `pnpm-workspace.yaml`
digest in `.github/versioning-runtime.json`; the CLI version, version recipe and
admission rules are unchanged.

The bounded packed-production Dnd compiler-diagnostic acceptance is renewed on
2026-12-09 through 2027-01-31 under the packages chapter; its exact scope and
fail-closed guards are unchanged.

## Live intake regression evidence

MIRA-GOV-003 qualification MUST test the live resolved SDK against its installed
version rather than a historical literal. This implementation repair is separate
from dependency-only adoption; subsequent version bumps retain the same contract.
