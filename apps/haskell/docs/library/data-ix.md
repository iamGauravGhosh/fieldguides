# Data.Ix

Enumerate a bounded range of indices and map each index to a zero-based offset.

**Scope:** Haskell 2010. **Package:** `base`.

Ix supports Int, Char, tuples of indices, and suitable derived enumeration types. Bounds are inclusive; range order must match index offsets.

## Import and explore

```haskell
import Data.Ix
```

This is an import fragment. In GHCi use `:browse Data.Ix` to see your installed version. Examples below assume this import and Prelude.

## Ix, range, index, inRange, rangeSize {#entry-1}

```haskell
range :: Ix a => (a,a) -> [a]; index :: Ix a => (a,a) -> a -> Int
```

Enumerate a range, compute its offset, test membership, or count its size.

For example, `index (3 :: Int,5) 4` gives `1`.

index is partial outside the bounds. Check with inRange before indexing external values.

## Usage and best practices

`range ((0,0),(1,1))` enumerates `(0,0),(0,1),(1,0),(1,1)`. `rangeSize (5 :: Int,3)` is 0. Large tuple ranges can grow quickly; size calculations use bounded Int. Deriving Ix for an enumeration is useful for arrays with domain-specific indices.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`Ix` · `inRange` · `index` · `range` · `rangeSize`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch19.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
