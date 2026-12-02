# Data.Traversable

Map with effects while preserving the structure on successful completion.

**Scope:** Modern base. **Package:** `base`.

Traverse combines the effects produced at each element. Whether it fails, enumerates choices, or performs IO depends on the Applicative instance.

## Import and explore

```haskell
import Data.Traversable
```

This is an import fragment. In GHCi use `:browse Data.Traversable` to see your installed version. Examples below assume this import and Prelude.

## Traversable, traverse, sequenceA, mapM, sequence, for, mapAccumL, mapAccumR {#entry-1}

```haskell
traverse :: (Traversable t, Applicative f) => (a -> f b) -> t a -> f (t b)
```

Turn element-wise contextual results into one contextual structure.

For example, `traverse (\n -> if n > 0 then Just n else Nothing) [1,2]` gives `Just [1,2]`.

A failing Maybe loses the full result. mapAccumL/R combine a mapping with threaded state; qualified imports avoid Data.List name clashes.

## Usage and best practices

`sequenceA [Just 1, Just 2]` is Just [1,2]. A traversal through a tuple visits only its last component, preserving earlier fields. See the language guide for a readMaybe example.

## Sources and related guides

[Primary module reference](https://hackage.haskell.org/package/base/docs/Data-Traversable.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
