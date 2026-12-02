# C Fieldguide

A VitePress reference for learning and using ISO C with GCC. Includes a learning path, language guides, all 31 C17/C23 standard header families, a searchable symbol catalog, advanced topics, and practical recipes. Portable examples default to C99; C90, C99, C11, C23 and GNU-specific differences are labeled.

## Develop

Requires Node.js 22+ and PNPM.

This app is now `apps/c` in the `fieldguides` monorepo. Run these commands from the workspace root:

```sh
pnpm install
pnpm --filter @apps/c dev
```

Open the URL printed by VitePress. No account, external search service, or API key is needed. Search is bundled locally by VitePress.

## Validate

```sh
pnpm --filter @apps/c check
pnpm --filter @apps/c check:theme
```

Checks local links, catalog references, version filters, all 37 C99 keywords and directive families, Vue/Markdown parsing, and labeled C sources with GCC's syntax-only mode. Quoted example headers are supplied for multi-file examples. The full check includes labeled C23 examples, so use GCC 14+ with a library providing `<stdbit.h>`. Set `CC` to choose a compiler executable. This does not create a production build. Production builds run in CI with `pnpm docs:build`; do not run build commands locally.

The theme check renders the Vue homepage, reference indexes, and documentation context in memory, validates navigation and tab-panel relationships, and checks CSS parsing and text contrast. It does not start a browser or verify visual layout. The theme defaults to dark mode, includes a light mode, and uses VitePress's locally bundled Inter font. The homepage's concept examples show expected output; they do not execute user code in the browser.

## Content

- `docs/learn`: a beginner's route through C.
- `docs/learn/multiple-files.md` and `project-layout.md`: header creation, include paths, source organization, and linking.
- `docs/language`: the language, including advanced object-model and concurrency topics.
- `docs/language/typedef.md`: type aliases, struct/callback/array aliases, const pitfalls, VLAs, and opaque interfaces.
- `docs/language/symbols.md` and `coverage.md`: searchable keywords/operators/features and an explicit C99 coverage/depth map.
- `docs/library`: header guides with symbol families, contracts, examples, error handling, and pitfalls.
- `docs/gcc`: diagnostics, standards, debugging, and GNU extensions.
- `docs/gcc/makefiles.md`: a GNU Make walkthrough with generated header dependencies.
- `docs/recipes`: complete programs that combine features.
- `docs/.vitepress/catalog.json`: searchable header and symbol metadata.
- `docs/.vitepress/language-catalog.json`: a separate searchable language index, including all 37 C99 keywords and all C99 directive families.
- [examples/temperature](examples/temperature/README.md): the complete C99 project used by the organization lessons. Its source/Makefile parity is checked locally; compilation, linking, output, and header-triggered rebuilds are verified in CI.

Sources and precise coverage limits are on `/about`. The symbol catalog is an index into explanatory header guides, not a claim of a separate exhaustive specification for each overload, optional Annex, or implementation extension. C23's new headers and major language changes have dedicated guidance; optional extended floating-point additions need platform-specific reference material.
