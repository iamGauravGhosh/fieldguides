# GHCi as a daily tool

Launch `ghci` for scratch expressions or `cabal repl` inside a package. The latter uses your component's dependencies, extensions, and module paths.

| Command | Purpose |
| --- | --- |
| `:load Main.hs` / `:l Main.hs` | Load source modules. |
| `:reload` / `:r` | Reload after editing. |
| `:type expression` / `:t` | Ask for a type. |
| `:info Name` / `:i` | Inspect declarations, instances, or fixity. |
| `:kind Type` / `:k` | Inspect a type constructor's kind. |
| `:browse Data.List` | Inspect module exports. |
| `:set -Wall` | Enable warnings. |
| `:set -XHaskell2010` | Select an edition. |
| `:{` followed by `:}` | Enter a multiline block. |
| `:quit` / `:q` | Leave GHCi. |

```text [GHCi transcript]
ghci> let double n = n * 2
ghci> :type double
double :: Num a => a -> a
ghci> double 21
42
```

When exploring overloaded expressions, an annotation such as `(maxBound :: Int)` fixes the intended type. Printed numeric types and inferred constraints can differ under interactive defaulting. GHCi's interactive extension/defaulting settings can differ from a source module; always check the saved module too.

A pure value must have a `Show` instance to print automatically. An IO action entered at the prompt is executed, so `putStrLn "hi"` prints `hi`. Use small examples before experimenting with file writes or other effects.

Source: [GHCi guide](https://downloads.haskell.org/ghc/9.12.2/docs/users_guide/ghci.html).
