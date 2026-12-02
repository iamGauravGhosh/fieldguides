# Fieldguides workspace

PNPM only. Node.js 22+. Use the pinned package manager version in the root package.json.

- `apps/c` contains the C99-first VitePress reference, GCC checks, examples, catalogs, and C-specific artwork.
- `packages/theme` owns the shared VitePress shell, CSS, and icons. Keep C-specific content in `apps/c`.
- `tooling/vitepress` owns common config, a generic link checker, and the language generator.
- `tooling/tsconfig` supplies shared editor/compiler options.
- Workspace package scopes follow ggstack: `@apps/*`, `@packages/*`, and `@tooling/*`.

Run `pnpm check` for workspace validation. Use `pnpm --filter @apps/c check` or `check:theme` for focused C checks. Compiler checks are syntax-only locally. Production builds and compiled C example execution are CI-only; do not run build commands locally. Do not start a dev server when one is already running.

Create language apps with `pnpm new:language <slug> ["Language name"]`, then `pnpm install`. The starter is intentionally incomplete; do not describe it as a full language reference. Keep source versions in pnpm-workspace.yaml catalogs. Do not add unused services or copy C content into another language app.

If a plan Markdown file is needed, put it in `.agents/plans/`.
