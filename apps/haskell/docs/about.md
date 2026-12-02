# Coverage, versions, and sources

This is a readable reference for **Haskell 2010 with practical GHC guidance**. It is written for someone learning programming as well as someone looking up a familiar function. It is an independent guide, not a normative definition of Haskell.

## What is covered

- A sequential learning path: tools, signatures, decisions, functions, data modeling, errors, evaluation, effects, and projects.
- The standard language's major expression/declaration forms, modules, type classes, derived instances, numeric classes, IO, and FFI, mapped in the [language reference](/language/).
- All **31 Report modules**, counting Prelude and the 30 library chapters. Each has a guide, operation families, practical contracts, examples, and a factual Report export inventory.
- Seven additional modern base module guides, a numeric-class reference, six complete recipes, compiler/tooling guides, and a packaged multi-module Cabal example.
- A searchable module/symbol browser. Reexported names appear once for each documented exporting module, so its entry count is not a unique-function count.

## Depth and limits

Operation families group related functions; a representative signature does not stand in for every member's exact type. Every Report export is inventoried, but not every alias, platform errno constant, class instance, or marshaling helper has a separate worked program. Follow the primary module reference for exact per-name historical signatures and version-matched Haddock for the installed API. This is broad standard coverage, not an exhaustive specification of every GHC/library release.

GHC extension and concurrency pages are orientations with selected examples, not a complete GHC manual. Packages such as text, bytestring, containers, time, and stm are outside the curated base reference. No browser compiler or code execution service is embedded: examples are explicitly displayed for use with local GHC/GHCi.

## Version policy

Portable examples select Haskell2010. Modern base signatures can generalize Report list operations to Foldable/Traversable and use the Applicative superclass of Monad. Historical names may be relocated or deprecated. GHC2024 starts in GHC 9.10.1; the edition is not a new Haskell language standard. GHC commands are linked to the **9.12.2** manual as a fixed documented baseline, without claiming it is the newest release.

CI checks Haskell examples with GHC 9.6.7 and 9.12.2. Local workspace checks validate content and type-check examples if GHC is available; they do not execute compiled examples. See the app README for exact checks and how to require a compiler.

## Primary sources

- [Haskell 2010 Language Report](https://www.haskell.org/onlinereport/haskell2010/) for standard syntax, semantics, Prelude, and standard libraries.
- [Report library contents](https://www.haskell.org/onlinereport/haskell2010/haskellpa2.html) for the complete module boundary. Each guide links its chapter.
- [GHC 9.12.2 User's Guide](https://downloads.haskell.org/ghc/9.12.2/docs/users_guide/index.html) for GHCi, warnings, editions, FFI, and runtime behavior.
- [GHC 9.12.2 libraries](https://downloads.haskell.org/ghc/9.12.2/docs/libraries/index.html) and package Haddock for actual modern signatures.
- [GHCup](https://www.haskell.org/ghcup/) for platform-specific installation.
- [Cabal User's Guide](https://cabal.readthedocs.io/en/stable/getting-started.html) for components, packages, and dependency configuration.

Examples and explanations are authored for this site. Export inventories list API names; they do not reproduce the Report's implementation. When a compiler result differs from an example, inspect its version, language settings, imports, and installed package documentation first.
