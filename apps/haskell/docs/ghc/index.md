# GHC and your project

GHC compiles Haskell; GHCi helps explore it; Cabal builds packages and resolves dependencies. Use the tools together rather than collecting arbitrary command-line flags.

- [Compiler modes, editions, and warnings](./compiler)
- [Working interactively in GHCi](./ghci)
- [A complete Cabal project](./cabal)
- [Packages and documentation versions](./packages)
- [Testing pure and effectful code](./testing)
- [Performance and runtime tools](./performance)

The portable examples use Haskell 2010. GHC-specific examples label their extensions. Consult your installed `ghc --version` and `ghc-pkg list base` before comparing signatures with online documentation.
