# A program with multiple modules

Separate reusable calculations from the executable. Module names follow directory paths below a source root: `Guide.Stats` belongs in `Guide/Stats.hs`.

## The reusable module

```haskell [Guide/Stats.hs]
module Guide.Stats (average) where

average :: [Double] -> Maybe Double
average [] = Nothing
average xs = Just (sum xs / fromIntegral (length xs))
```

The explicit export list exposes only `average`. It returns `Nothing` rather than dividing by zero for an empty list. The simple implementation traverses a finite list more than once; [strict folds](../library/data-list) can combine the work for large data.

## The executable

```haskell [Main.hs]
module Main where

import Guide.Stats (average)

main :: IO ()
main = do
  print (average [10, 20, 30])
  print (average [])
```

From the folder containing both `Main.hs` and `Guide/`, use `ghc -XHaskell2010 -Wall Main.hs -o stats`. Expected output:

```text
Just 20.0
Nothing
```

GHC follows the import to compile `Guide.Stats`. Do not concatenate modules into one file. In GHCi use `:load Main.hs`, then `main`.

For a Cabal project put reusable modules below `src/`, the executable below `app/`, list modules under `exposed-modules` or `other-modules`, and set `hs-source-dirs` for each component. The [Cabal guide](../ghc/cabal) contains a complete project layout.
