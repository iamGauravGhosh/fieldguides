# Packages, standard libraries, and versions

A module name does not tell you whether a package is a language standard, bundled with GHC, or an additional dependency.

| Layer | Examples | How to treat it |
| --- | --- | --- |
| Haskell 2010 Report | `Prelude`, `Data.List`, `System.IO`, FFI modules | Portable language/library baseline. |
| Modern `base` | `Data.Either`, `Data.Foldable`, `Control.Applicative`, `Control.Exception` | Version follows GHC; APIs evolve. |
| Other packages | `array`, `containers`, `text`, `bytestring`, `directory`, `filepath`, `time` | Declare directly in Cabal even when supplied with your GHC distribution. |
| GHC-specific APIs | `GHC.*` | Compiler-specific and often less stable; prefer public alternatives. |

`Data.Array` is in the Report but supplied by the separate `array` package on modern GHC. `Data.Map.Strict` is in `containers`; `Data.Text` is in `text`. Do not guess that every `Data.*` module is in `base`.

## Inspect your installation

```sh
ghc --version
ghc-pkg list base
ghc-pkg list
cabal haddock
```

Use the Haddock documentation for the installed package version. The [GHC library index](https://downloads.haskell.org/ghc/9.12.2/docs/libraries/index.html) is a fixed versioned reference, not a claim about your current compiler. In GHCi, `:browse Module` and `:info symbol` reveal the actual available API.

Cabal resolves declared package dependencies. Use `cabal repl` so project imports see the same packages as builds. A globally installed package is not a reason to omit a direct dependency. A freeze file can record an application's dependency plan; libraries usually need tested version bounds instead of assuming one exact solution works for everyone.
