# Haskell Fieldguide

A VitePress app using the shared Fieldguides shell, with 87 documentation pages: a beginner learning path, Haskell 2010 language guides, all 31 Report module guides, seven additional modern base module guides, numeric operations, six practical recipes, and GHC/Cabal guidance. Report export inventories and operation families provide broad standard coverage; see [coverage and limits](docs/about.md) for depth and historical API notes.

From the workspace root, using the pinned PNPM version:

```sh
pnpm install
pnpm dev:haskell
pnpm --filter @apps/haskell check
pnpm check
```

The Haskell dev port is **5175**. Do not start another server if one is already running. The app includes VitePress local search, module/symbol filtering, responsive navigation, dark/light themes, and a text-focused homepage with selectable worked examples. Sidebar groups start expanded and remain individually collapsible; navigation preserves manual choices. It displays examples for local GHC/GHCi; it does not run a compiler in the browser.

## Validation

`check` validates local links/anchors, compiles Markdown and Vue templates, checks SSR and real Vue interaction handlers, catalog/navigation targets, protects the standard module boundary, verifies packaged programs match their documented source, and invokes `check:examples`.

`check:examples` uses `ghc -XHaskell2010 -Wall -fno-code` for the packaged programs and representative library expressions. It creates only temporary checking artifacts, produces no executable, and runs no Haskell code. It also checks the containers-based ecosystem fragment. If GHC is absent, local checks explicitly report the skipped compiler step. To require GHC:

```sh
pnpm --filter @apps/haskell check:examples --require-ghc
```

Set `GHC` to select a compiler executable. CI requires GHC and checks 9.6.7 and 9.12.2. `test:examples` is guarded as **CI-only**: it compiles programs and checks success, invalid input, output streams, and exit status. Production VitePress builds are also CI-only. No new service is required.

## Examples

- `examples/programs/`: standalone source files from guides and recipes.
- `examples/multi-module/`: the reusable statistics module plus executable.
- `examples/hello-guide/`: the documented Cabal library, executable, and tests.
- `examples/manifest.json`: correspondence between complete source fences and files.
- `examples/library-expressions.json`: representative library expressions used by type checks.

Examples specify Haskell2010 unless an extension is shown. The package project sets its edition explicitly. The library distinguishes Report modules, modern base additions, and external packages; historically standard exports can differ from current GHC exports.

Language-specific content, components, catalog, and styles stay in this app. The shared shell remains in `@packages/theme`. PNPM owns the web app dependencies; GHC/Cabal commands in the lessons are for the Haskell programs being documented.
