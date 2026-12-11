import {
  defineConfig,
  groupedIdVerification,
  tableRequirements,
} from "@lapismd/spec-validator";

export default defineConfig(tableRequirements(), {
  name: "mira-mde",
  idPattern: /^MIRA-[A-Z]+-\d{3}$/,
  ruleIds: {
    summary: "MIRA-GOV-001",
    governance: "MIRA-GOV-002",
    verification: "MIRA-GOV-002",
    book: "MIRA-GOV-001",
    bookIgnore: "MIRA-GOV-007",
    storybookMirrors: "MIRA-GOV-001",
    packageDocs: "MIRA-GOV-001",
    markdownlint: "MIRA-GOV-001",
    specFirst: "MIRA-GOV-003",
    internal: "MIRA-GOV-006",
    qmd: "MIRA-GOV-006",
  },
  check: {
    lanes: [
      {
        name: "dependency-intake",
        command: "node",
        args: ["scripts/dependency-automation/check-workspace-intake.mjs"],
      },
      { name: "markdownlint", command: "pnpm", args: ["spec:lint"] },
    ],
  },
  validators: {
    summary: true,
    governance: {
      acceptance: false,
      normative: true,
      proseLimits: false,
      references: true,
      changeMap: true,
    },
    verification: groupedIdVerification({
      headers: {
        ids: ["Requirements"],
        status: ["Status"],
        evidence: ["Evidence"],
        required: [],
      },
      statuses: [
        "Implemented",
        "Partial",
        "In progress",
        "Planned",
        "Visual pending",
      ],
      statusMatch: "prefix",
      rowMultiplicity: "at-least-one",
    }),
    book: true,
    qmd: {
      collection: "mira-mde-spec",
      configPath: ".qmd/index.yml",
    },
    storybookMirrors: {
      style: "stories-spec",
      directory: "stories/spec",
      registryPath: "stories/spec/spec-chapters.ts",
      registryEntryTemplate: 'source: "<chapter>"',
    },
    packageDocs: {
      root: "packages",
      packagePattern: "^(?:mira-)?plugin-(.+)$",
      chapterTemplate: "plugins/<name>.md",
      identityTemplate: "@lapismd/mira-plugin-<name>",
    },
    markdownlint: false,
    specFirst: {
      dependencyUpdates: true,
      mode: "mapped",
      canonicalPattern: "^spec/src/(?!SUMMARY\\.md$).+\\.md$",
      ignore: [
        "(^|/)node_modules/",
        "(^|/)(?:dist|build|\\.svelte-kit|\\.turbo)/",
        "(^|/)(?:coverage|test-results|playwright-report|storybook-static)/",
        "^spec/book/",
        "^tests/",
        "\\.(?:spec|test)\\.[cm]?[jt]sx?$",
        "\\.stories\\.(?:svelte|[cm]?[jt]sx?)$",
        "^stories/(?!catalog/)",
        "\\.(?:actual|diff)\\.png$",
      ],
      rules: [
        {
          pattern:
            "^(?:scripts/development-audit(?:\\.spec)?\\.mjs$|\\.github/development-audit-policy\\.json$)",
          chapters: ["spec/src/spec-governance.md"],
        },
        {
          pattern:
            "^(?:scripts/dependency-automation/|\\.github/dependency-automation/|\\.qmd/)",
          chapters: [
            "spec/src/architecture.md",
            "spec/src/packages.md",
            "spec/src/spec-governance.md",
          ],
        },
        {
          pattern: "^packages/mira/licenses/math-adapters/",
          chapters: ["spec/src/architecture.md", "spec/src/packages.md"],
        },
        {
          pattern: "^scripts/check-package-tarballs\\.mjs$",
          chapters: ["spec/src/packages.md", "spec/src/spec-governance.md"],
        },
        {
          pattern: "^scripts/math-compile-diagnostics(?:\\.spec)?\\.mjs$",
          chapters: ["spec/src/packages.md", "spec/src/spec-governance.md"],
        },
        {
          pattern: "^scripts/(?:build|check)-math-adapters(?:\\.spec)?\\.mjs$",
          chapters: ["spec/src/architecture.md", "spec/src/packages.md"],
        },
        {
          pattern:
            "^(?:scripts/validation(?:/|\\.mjs$)|\\.prettierignore$|eslint\\.config\\.js$)",
          chapters: ["spec/src/architecture.md", "spec/src/packages.md"],
        },
        {
          pattern: "^\\.markdownlint\\.json$",
          chapters: ["spec/src/spec-governance.md"],
        },
        {
          pattern:
            "^packages/(?:plugin-ai|mira-plugin-ai)/(?:src/|package\\.json$)",
          chapters: ["spec/src/packages.md", "spec/src/plugins/ai.md"],
        },
        {
          pattern:
            "^packages/(?:plugin-mermaid|mira-plugin-mermaid)/(?:src/|package\\.json$)",
          chapters: ["spec/src/packages.md", "spec/src/plugins/mermaid.md"],
        },
        {
          pattern:
            "^packages/(?:mira|core|extensions|codemirror|codemirror-markdown|codemirror-rich|codemirror-tables|preview)/(?:src/|package\\.json$)",
          chapters: ["spec/src/editor-and-markdown.md", "spec/src/packages.md"],
        },
        {
          pattern:
            "^packages/(?:default-ui|mira-editor|ui)/(?:src/|package\\.json$)",
          chapters: [
            "spec/src/mira-editor-and-frameworks.md",
            "spec/src/packages.md",
          ],
        },
        {
          pattern:
            "^(?:packages/(?:svelte|react|vanilla|mira-react|mira-vanilla)|internal/adapters/(?:vue|solid))/(?:src/|package\\.json$)",
          chapters: [
            "spec/src/mira-editor-and-frameworks.md",
            "spec/src/packages.md",
          ],
        },
        {
          pattern:
            "^packages/(?:theme-obsidian/(?:src/|styles\\.css$|package\\.json$)|(?:mira|mira-editor|mira-react)/src/.+\\.css$)",
          chapters: ["spec/src/packages.md", "spec/src/styling.md"],
        },
        {
          pattern: "^(?:\\.storybook/|stories/catalog/)",
          chapters: ["spec/src/storybook-catalog.md"],
        },
        {
          pattern:
            "^(?:scripts/(?:check-spec-.+|check-catalog(?:\\.spec)?|check-package-boundaries(?:\\.spec)?|check-release-.+|create-github-releases(?:\\.spec)?|prepare-release|publish-release(?:\\.spec)?|release-manifest(?:\\.spec)?|release-plan(?:\\.spec)?|sync-release-versions(?:\\.spec)?|verify-(?:npm-provenance|release)(?:\\.spec)?)\\.mjs|\\.markdownlint(?:-cli2)?\\.jsonc|spec/book\\.toml|\\.github/(?:workflows/.+\\.ya?ml|versioning-runtime\\.json)$|AGENTS\\.md$|spec-validator\\.config\\.mjs$)",
          chapters: ["spec/src/spec-governance.md"],
        },
        {
          pattern:
            "^(?:package\\.json|pnpm-lock\\.yaml|pnpm-workspace\\.yaml|turbo\\.json|tsconfig(?:\\.[^.]+)*\\.json|playwright(?:\\.[^.]+)*\\.config\\.ts)$",
          chapters: ["spec/src/architecture.md", "spec/src/packages.md"],
        },
      ],
      protected: [
        "^(?:scripts/development-audit(?:\\.spec)?\\.mjs$|\\.github/development-audit-policy\\.json$)",
        "^(?:scripts/dependency-automation/|\\.github/dependency-automation/|\\.qmd/)",
        "^packages/mira/licenses/math-adapters/",
        "^scripts/check-package-tarballs\\.mjs$",
        "^scripts/(?:build|check)-math-adapters(?:\\.spec)?\\.mjs$",
        "^(?:scripts/validation(?:/|\\.mjs$)|\\.prettierignore$|eslint\\.config\\.js$)",
        "^\\.markdownlint\\.json$",
        "^(?:packages/[^/]+/src/|\\.storybook/|stories/catalog/|scripts/(?:check-spec-.+|check-catalog(?:\\.spec)?|check-package-boundaries(?:\\.spec)?|check-release-.+|create-github-releases(?:\\.spec)?|prepare-release|publish-release(?:\\.spec)?|release-manifest(?:\\.spec)?|release-plan(?:\\.spec)?|sync-release-versions(?:\\.spec)?|verify-(?:npm-provenance|release)(?:\\.spec)?)\\.mjs|\\.markdownlint(?:-cli2)?\\.jsonc|spec/book\\.toml|\\.github/(?:workflows/.+\\.ya?ml|versioning-runtime\\.json)$|AGENTS\\.md$|spec-validator\\.config\\.mjs$|package\\.json$|pnpm-lock\\.yaml$|pnpm-workspace\\.yaml$|turbo\\.json$|tsconfig(?:\\.[^.]+)*\\.json$|playwright(?:\\.[^.]+)*\\.config\\.ts$)",
      ],
    },
  },
});
