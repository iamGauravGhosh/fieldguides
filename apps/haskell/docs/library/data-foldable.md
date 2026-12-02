# Data.Foldable

Reduce a structure or run effects while ignoring their results.

**Scope:** Modern base. **Package:** `base`.

Foldable describes visiting elements in the instance's defined order. It says nothing about the structure having random access.

## Import and explore

```haskell
import Data.Foldable
```

This is an import fragment. In GHCi use `:browse Data.Foldable` to see your installed version. Examples below assume this import and Prelude.

## Foldable, fold, foldMap, foldr, foldl', toList {#entry-1}

```haskell
foldMap :: (Foldable t, Monoid m) => (a -> m) -> t a -> m
```

Map elements into a monoid, combine them, or convert to a list.

For example, `toList (Just 3)` gives `[3]`.

For tuples/Either, the element parameter is the final one, so a Left contributes no elements.

## traverse_, for_, sequenceA_, asum {#entry-2}

```haskell
traverse_ :: (Foldable t, Applicative f) => (a -> f b) -> t a -> f ()
```

Run contextual work in element order without retaining the results; asum combines alternatives.

For example, `traverse_ print [1,2]` gives `prints 1 then 2 on separate lines`.

IO execution is sequential; underscore traversal does not imply parallelism.

## Usage and best practices

Modern Prelude reexports many reductions. Understand an instance's traversal order before using noncommutative accumulation. For actual shape-preserving mapping with effects, use Traversable.

## Sources and related guides

[Primary module reference](https://hackage.haskell.org/package/base/docs/Data-Foldable.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
