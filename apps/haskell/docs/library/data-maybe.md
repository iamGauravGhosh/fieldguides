# Data.Maybe

Represent absence explicitly and transform optional values without unsafe unwrapping.

**Scope:** Haskell 2010. **Package:** `base`.

`data Maybe a = Nothing | Just a`. Nothing is a normal value, not an exception. Pattern matching makes both possible outcomes visible.

## Import and explore

```haskell
import Data.Maybe
```

This is an import fragment. In GHCi use `:browse Data.Maybe` to see your installed version. Examples below assume this import and Prelude.

## maybe {#entry-1}

```haskell
maybe :: b -> (a -> b) -> Maybe a -> b
```

Choose a fallback for Nothing, or transform the payload of Just.

For example, `maybe "unknown" show (Just (42 :: Int))` gives `"42"`.

Both branches produce the same result type.

## isJust, isNothing {#entry-2}

```haskell
isJust, isNothing :: Maybe a -> Bool
```

Test which constructor is present.

For example, `isNothing (Nothing :: Maybe Int)` gives `True`.

Testing and then calling fromJust duplicates reasoning; prefer one case expression.

## fromMaybe, fromJust {#entry-3}

```haskell
fromMaybe :: a -> Maybe a -> a; fromJust :: Maybe a -> a
```

Supply a default, or extract a value without a default.

For example, `fromMaybe 0 Nothing` gives `0`.

`fromJust Nothing` throws. Prefer fromMaybe or exhaustive patterns.

## listToMaybe, maybeToList {#entry-4}

```haskell
listToMaybe :: [a] -> Maybe a; maybeToList :: Maybe a -> [a]
```

Convert between zero/one optional values and lists.

For example, `listToMaybe [10,20]` gives `Just 10`.

listToMaybe deliberately discards all but the first element.

## catMaybes, mapMaybe {#entry-5}

```haskell
catMaybes :: [Maybe a] -> [a]; mapMaybe :: (a -> Maybe b) -> [a] -> [b]
```

Collect present values or map a function while dropping absent results.

For example, `catMaybes [Just 1,Nothing,Just 3]` gives `[1,3]`.

Dropping failed results is appropriate only when losing them is intended.

## Usage and best practices

Use Maybe for expected absence such as lookup failure. If the caller needs a reason, use Either. `fmap f` changes a present payload, and `traverse` can combine several optional computations while stopping on absence.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`Just` · `Maybe` · `Nothing` · `catMaybes` · `fromJust` · `fromMaybe` · `isJust` · `isNothing` · `listToMaybe` · `mapMaybe` · `maybe` · `maybeToList`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch21.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
