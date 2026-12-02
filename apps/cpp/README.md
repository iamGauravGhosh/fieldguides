# C++ Fieldguide

A C++20-first VitePress reference using the workspace’s shared theme. Includes beginner lessons, practical language guides, all 107 C++23 C++/cname headers indexed into family guides, a separate C .h inventory, documented API searches, GNU g++ tooling, and recipes. Coverage is broad but not an exhaustive overload/member specification; see [coverage and sources](docs/about.md).

From the workspace root:

```sh
pnpm install
pnpm dev:cpp
pnpm --filter @apps/cpp check
```

Port: **5174**. Do not start another server on the same port. Use `CXX=g++-14 pnpm --filter @apps/cpp check` to select a compiler; g++14+ is the baseline CI toolchain. C++23 availability is detected per feature and unavailable examples are listed explicitly.

Local checks render Markdown and Vue templates, validate links and catalogs, check all reserved keywords and the frozen C++23 header inventory, verify search filters and packaged examples, and run **syntax-only** compiler checks. `pnpm check` also runs `check:theme` for config/navigation resolution, SSR, real Vue index and homepage interactions, deployment base paths, and CSS parsing. Browser visual QA remains separate. They do not emit object files or executables.

CI additionally runs `pnpm --filter @apps/cpp check:examples`, which compiles/links/executes supported complete examples in temporary directories and compares published outputs. That command requires CI and its GNU support libraries (`libstdc++exp` and TBB). Interactive input is supplied deterministically; the command-line file-reader recipe is marked manual. Modules are explanatory multi-unit snippets and are not part of the standalone compiler checks.

The multi-file project is in [examples/stats](examples/stats/README.md); CI verifies its output and header dependency tracking. Production builds and compiled example execution are CI-only; do not run them locally.

Content lives in `docs/`. The header/API catalog is `docs/.vitepress/catalog.json`, the feature index is `language-catalog.json`, and navigation is `navigation.json`. Update related entries and example labels alongside edits. C++ content stays in this app; shared appearance comes from `@packages/theme`.
