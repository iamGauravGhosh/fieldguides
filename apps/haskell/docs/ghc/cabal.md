# Organize a Cabal project

Cabal describes components, dependencies, modules, and language settings. This small package separates a reusable function, executable, and test.

```text
hello-guide/
  hello-guide.cabal
  src/Guide/Greeting.hs
  app/Main.hs
  test/Main.hs
```

## Package description

```text [hello-guide.cabal]
cabal-version: 3.0
name: hello-guide
version: 0.1.0.0
build-type: Simple

library
  exposed-modules: Guide.Greeting
  hs-source-dirs: src
  build-depends: base >= 4.18 && < 5
  default-language: Haskell2010
  ghc-options: -Wall -Wcompat

executable hello-guide
  main-is: Main.hs
  hs-source-dirs: app
  build-depends: base >= 4.18 && < 5, hello-guide
  default-language: Haskell2010
  ghc-options: -Wall -Wcompat

test-suite greeting-tests
  type: exitcode-stdio-1.0
  main-is: Main.hs
  hs-source-dirs: test
  build-depends: base >= 4.18 && < 5, hello-guide
  default-language: Haskell2010
  ghc-options: -Wall -Wcompat
```

The `base` lower bound chooses a modern GHC-era library baseline, not a requirement of Haskell syntax. Adjust bounds only after testing the compiler versions you intend to support.

## Reusable implementation

```haskell [src/Guide/Greeting.hs]
module Guide.Greeting (greeting) where

greeting :: String -> String
greeting "" = "Hello, stranger!"
greeting name = "Hello, " ++ name ++ "!"
```

## Entry point

```haskell [app/Main.hs]
module Main where

import Guide.Greeting (greeting)

main :: IO ()
main = putStrLn (greeting "Ada")
```

Output: `Hello, Ada!`.

## Test component

```haskell [test/Main.hs]
module Main where

import Control.Monad (unless)
import Guide.Greeting (greeting)
import System.Exit (exitFailure)

main :: IO ()
main = do
  unless (greeting "Ada" == "Hello, Ada!") exitFailure
  unless (greeting "" == "Hello, stranger!") exitFailure
  putStrLn "Greeting tests passed"
```

In this example project's directory, use `cabal build`, `cabal run hello-guide`, `cabal repl lib:hello-guide`, and `cabal test`. `build-depends` belongs to each component, not globally. List private helper modules under `other-modules` so source distributions contain them.

Source: [Cabal getting started](https://cabal.readthedocs.io/en/stable/getting-started.html).
