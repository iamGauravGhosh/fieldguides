# Functions, currying, and composition

A function transforms input into output. Pure functions have no observable effects beyond that result. The same inputs produce the same result, though evaluation may fail or never finish.

```haskell
add :: Integer -> Integer -> Integer
add x y = x + y

addTen :: Integer -> Integer
addTen = add 10

lengths :: [String] -> [Int]
lengths = map length
```

These are declarations. `add 3 4` is `7`; `addTen 5` is `15`; `lengths ["hi", "there"]` is `[2,5]`. `add 10` is partial application, not a partial function: it safely returns a function waiting for another argument.

## Three ways to transform a list

```text [GHCi transcript]
ghci> map (\n -> n * 2) [1,2,3]
[2,4,6]
ghci> map (* 2) [1,2,3]
[2,4,6]
ghci> let double n = n * 2
ghci> map double [1,2,3]
[2,4,6]
```

A lambda `\n -> ...` is an unnamed function. Name a helper when the name explains the domain or the body becomes long.

## Compose small steps

```haskell
nonemptyWords :: String -> [String]
nonemptyWords = filter (not . null) . words
```

This fragment splits text into words, then filters empty words (redundant for `words`, useful here to show composition). `(f . g) x` is `f (g x)`. Prefer an explicit argument when several composed steps obscure the types.

`flip` reverses a two-argument function's argument order; `curry` converts a tuple-taking function into separate arguments; `uncurry` does the reverse. `map (uncurry (+)) [(1,2),(3,4)]` is `[3,7]`.

Recursive functions need a productive or terminating path; [recursion](./recursion) shows both. A partial function fails for some inputs; use exhaustive patterns and explicit result types to reduce that risk.
