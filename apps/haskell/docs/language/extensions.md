# GHC editions and extensions

Haskell 2010 is a language standard. GHC2021 and GHC2024 are GHC-defined collections of extensions. They do not mean “the Haskell 2021/2024 standard.” Select an edition explicitly so compiler defaults cannot silently choose one for you.

```haskell
{-# LANGUAGE Haskell2010 #-}
```

Put a pragma before the module declaration, or use Cabal's `default-language`. GHC2024 requires GHC 9.10.1 or later. Use a compiler that supports every extension your project enables.

## Extensions you will meet

| Extension | What it changes | Example or use |
| --- | --- | --- |
| `BangPatterns` | `!` patterns demand WHNF | Force a numeric accumulator. |
| `LambdaCase` | Pattern matching without naming the argument | `\case Nothing -> 0; Just n -> n` |
| `OverloadedStrings` | String literals use `IsString` | Text literals with `text`. |
| `ScopedTypeVariables` | Scope explicit type variables into definitions | Align inner annotations with outer `forall`. |
| `TypeApplications` | Supply a visible type argument | `readMaybe @Int "42"` with suitable imports/extensions. |
| `DeriveFunctor` | Generate structural Functor instances | Container-like ADTs. |
| `DerivingStrategies` | Select `stock`, `newtype`, or `anyclass` deriving | Clarify which implementation is generated. |
| `GADTs`, `DataKinds` | Richer result types / promote data to types | Encode invariants checked at compile time. |
| `TypeFamilies` | Type-level functions | Associate result types with instances. |
| `RankNTypes` | Polymorphic arguments/results in more positions | APIs that accept reusable polymorphic functions. |
| `TemplateHaskell` | Compile-time code generation | Generated declarations; adds staging complexity. |

## A small GHC-specific example

```haskell [StrictSum.hs]
{-# LANGUAGE BangPatterns #-}
module Main where

strictSum :: [Integer] -> Integer
strictSum = go 0
  where
    go !total [] = total
    go !total (x:xs) = go (total + x) xs

main :: IO ()
main = print (strictSum [1..100])
```

Output is `5050`. The bang forces each total to WHNF. `foldl'` is a simpler standard library choice for this calculation.

Add extensions for a concrete need and explain them in public examples. Advanced GHC features have many separate rules; this page is an orientation, not an exhaustive extension manual. Use the [GHC extension reference](https://downloads.haskell.org/ghc/9.12.2/docs/users_guide/exts.html) for individual specifications.
