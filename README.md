# Fieldguides

A PNPM + Turborepo monorepo for approachable programming-language references, following [ggstack's workspace conventions](https://github.com/gg-open-source/ggstack). Each language is an independent VitePress app, with a shared documentation theme, dependency catalog, and tooling.

```text
fieldguides/
  apps/
    c/                    C content, catalogs, examples, and 3D artwork
    cpp/                  C++ language/library guides and GNU g++ examples
    haskell/              Haskell 2010, modern base, GHC, and worked examples
    cuda/                 CUDA C++, NVCC, runtime, CCCL, and GPU examples
    fp/                   Functional programming across five languages
  packages/
    theme/                Shared VitePress shell, styles, and Vue icons
  tooling/
    tsconfig/             Shared TypeScript configuration
    vitepress/            Site defaults, link checker, and language generator
  pnpm-workspace.yaml     Packages and pinned dependency catalogs
  turbo.json              Development, checks, and CI build tasks
```

## Develop

Requires Node.js 22+ and PNPM 10.33.0. The former `c-reference` project is now `apps/c` in this workspace.

```sh
pnpm install
pnpm dev:c
pnpm dev:cpp
```

The C site uses port 5173. Stop an old C Fieldguide dev server before starting it from the new workspace. `pnpm dev` starts all language apps; `pnpm --filter @apps/c dev` selects just C. The previous root aliases `pnpm docs:dev` and `pnpm docs:preview` still select C.

## Check

```sh
pnpm check
```

Runs the tooling tests and every app's checks through Turbo. C retains its 75 documentation pages, searchable catalogs, C99-first examples, GCC syntax checks, theme/component tests, and 3D-renderer checks. Full C validation requires GCC 14+ and a C library with `<stdbit.h>`; set `CC` to select the compiler. See [the C app README](apps/c/README.md).

Production builds are **CI-only**. CI runs `pnpm build`, verifies the multi-file C example, and uploads every site's output. Shared packages export source directly and need no build step.

## CUDA reference

`pnpm dev:cuda` serves the CUDA Fieldguide on port 5176. It includes 53 beginner and reference guides, 177 indexed feature/API entries, 18 complete programs, an API explorer, and an interactive thread-index model. Its baseline is CUDA Toolkit 13.0 with C++17; local checks are syntax-only where supported, CI compiles/links, and optional GPU CI executes the examples. See [the CUDA README](apps/cuda/README.md) for coverage, compiler selection, and hardware requirements.

## Haskell reference

`pnpm dev:haskell` serves the Haskell Fieldguide on port 5175. It includes a beginner learning path, language guides, all Report module guides, a searchable library catalog, GHC/Cabal guidance, and complete example programs. See [the Haskell README](apps/haskell/README.md) for coverage and compiler checks.

## C++ reference

The C++ app uses port 5174. Run `pnpm dev:cpp` to develop it and `pnpm --filter @apps/cpp check` for focused validation. It uses C++20 for teaching, labels C++23 additions, indexes all 107 C++23 C++/cname headers, and provides complete examples, API tables, best practices, GNU g++ guidance, and recipes. It is not an exhaustive overload-by-overload reference. See [the C++ app README](apps/cpp/README.md). Set `CXX` to choose g++; local compiler checks are syntax-only. CI also links/runs supported examples and the multi-file C++ project.

## Functional programming guide

`pnpm dev:fp` serves the cross-language Functional Programming Fieldguide on port 5177. It includes eight concept guides, five language notes (C, C++, Haskell, Python, TypeScript), 25 complete programs, an example explorer, a pipeline lab, and exercises with solutions. Run `pnpm --filter @apps/fp check` for focused checks. See [the FP README](apps/fp/README.md) for baselines and validation.

## Add another language

```sh
pnpm new:language rust Rust
pnpm install
pnpm --filter @apps/rust dev
```

For names that differ from their folder slug:

```sh
pnpm new:language cpp "C++"
```

This creates a VitePress app in `apps/<slug>` with the shared theme and config, navigation, honest starter pages, local-link checking, and the next unused workspace dev port. Existing app directories are never intentionally overwritten. Starter pages must be replaced with actual language documentation.

Use `@apps/<folder>`, `@packages/<folder>`, and `@tooling/<folder>` package names, matching ggstack. Depend on workspace packages with `workspace:*`; keep VitePress and Vue versions in the root `catalogs.app` section. Each app owns its language-specific content and components. Shared appearance belongs in `packages/theme`.
