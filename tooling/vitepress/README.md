# VitePress tooling

`defineFieldguideConfig` supplies local search, dark mode, clean URLs, line numbers, and documentation navigation defaults. Apps override these with their own config.

`fieldguide-check` validates local Markdown links and anchors from an app's `docs` folder. The C app retains its more detailed GCC/content/component checks instead.

`pnpm new:language <slug> ["Language name"]` creates another language app from the workspace root. Its fixtures and checks are tested in temporary workspaces with `pnpm --filter @tooling/vitepress check`.
