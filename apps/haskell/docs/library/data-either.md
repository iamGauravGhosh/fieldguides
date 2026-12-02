# Data.Either

Model errors with Left and success with Right; transform and partition the results.

**Scope:** Modern base. **Package:** `base`.

Either itself is a standard Prelude type. This convenience module is a modern base addition to the Report module list.

## Import and explore

```haskell
import Data.Either
```

This is an import fragment. In GHCi use `:browse Data.Either` to see your installed version. Examples below assume this import and Prelude.

## either, isLeft, isRight, lefts, rights, partitionEithers {#entry-1}

```haskell
either :: (a -> c) -> (b -> c) -> Either a b -> c; partitionEithers :: [Either a b] -> ([a],[b])
```

Eliminate a result with two handlers, test its shape, or collect each side of a list.

For example, `partitionEithers [Left "bad",Right (3 :: Int),Left "empty"]` gives `(["bad","empty"],[3])`.

Dropping Left values with rights loses failure information; only do that deliberately.

## Usage and best practices

Functor maps over Right; Left is preserved. Monad sequencing stops at the first Left, not all failures. Use a custom error type for structured recovery.

## Sources and related guides

[Primary module reference](https://hackage.haskell.org/package/base/docs/Data-Either.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
