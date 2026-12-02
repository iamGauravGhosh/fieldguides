# Functional Programming Fieldguide

A cross-language VitePress learning app in the Fieldguides workspace. Eight concept guides explain purity, immutability, higher-order functions, composition, collections, recursion, errors, and effects. Five language guides cover C99, C++20, Haskell 2010, Python 3.12+, and TypeScript 5.9+ / ES2020.

The app includes 25 complete standard-library programs, a searchable example explorer with language selection and clipboard controls, a reactive pipeline lab, exercises with solutions, a glossary, and primary-source links. It is an introductory guide, not an exhaustive functional programming or language reference.

From the workspace root:

```sh
pnpm install
pnpm dev:fp
pnpm --filter @apps/fp check
```

The dev port is **5177**. Do not start another dev server if one is already running. The app uses `@packages/theme`, `@tooling/vitepress`, and catalog-pinned dependencies. Its identity, interactive components, and content are local to `apps/fp`.

`check` validates local links, navigation, Markdown/Vue compilation, server rendering, interactive behavior, and the complete example matrix. It performs syntax-only checks with GCC, g++, GHC, Python, and TypeScript. Missing tools are reported as skips locally and fail in CI. Override compilers with `CC`, `CXX`, or `GHC`.

The canonical complete programs are in `docs/.vitepress/theme/examples.json`; concept-page fences must match them. Commands run in a temporary directory. The pipeline lab is a fixed browser model, not a multi-language runtime. `test:examples` compiles and executes the 25 programs in CI and compares output; **do not run compiled examples or production builds locally**. `pnpm check` validates the whole workspace.
