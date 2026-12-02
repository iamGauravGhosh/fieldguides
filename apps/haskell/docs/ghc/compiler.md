# Compile, check, and choose an edition

For a single `Main.hs`, these commands serve different purposes:

```sh
ghc -XHaskell2010 -Wall -fno-code Main.hs
ghc -XHaskell2010 -Wall Main.hs -o app
runghc Main.hs
```

The first checks without generating code, the second produces an executable, and `runghc` runs a source program. In a package use `cabal build` or `cabal repl` so imports and dependency flags match the package description. These are instructions for your Haskell programs; this Fieldguides repository keeps its own production builds in CI.

## Language edition

Use `-XHaskell2010` or `default-language: Haskell2010` for the portable baseline. GHC2021 and GHC2024 enable bundles of extensions; GHC2024 first appears in GHC 9.10.1. A `LANGUAGE` pragma can enable an individual extension in a module. Do not depend on a release's implicit default.

## Useful warnings

`-Wall` enables a broad set, not every warning. Add `-Wcompat`, `-Wincomplete-uni-patterns`, and `-Wincomplete-record-updates`. Review warnings during development; `-Werror` is a project/CI policy, not a beginner requirement. Warnings can differ between compiler versions.

## Compilation and linking

GHC discovers imported local modules in `--make` mode, which is normally selected for source input. `-i` adds module search paths; `-package` exposes a package to a direct compiler invocation. Prefer Cabal for repeatable package builds. Linker errors are later than type errors and often concern missing foreign objects or libraries.

Primary source: [GHC 9.12.2 User's Guide](https://downloads.haskell.org/ghc/9.12.2/docs/users_guide/using.html).
