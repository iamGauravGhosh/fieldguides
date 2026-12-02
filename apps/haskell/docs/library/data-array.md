# Data.Array

Immutable boxed arrays with explicit lower and upper index bounds.

**Scope:** Haskell 2010. **Package:** `array`.

The Report standardizes this module, but modern GHC supplies it in the separate `array` package. Add `array` to build-depends. Array indices need an Ix instance. Values are lazy; the array's bounds and index structure are not an unbounded stream.

## Import and explore

```haskell
import Data.Array
```

This is an import fragment. In GHCi use `:browse Data.Array` to see your installed version. Examples below assume this import and Prelude.

## Array, array, listArray {#entry-1}

```haskell
array :: Ix i => (i,i) -> [(i,e)] -> Array i e; listArray :: Ix i => (i,i) -> [e] -> Array i e
```

Construct an array from index/value pairs or values in index order.

For example, `elems (listArray (1,3) [10,20,30] :: Array Int Int)` gives `[10,20,30]`.

Out-of-range associations are invalid; missing entries are undefined when accessed; duplicate indices have undefined value behavior in the Report. Supply exactly one value per intended cell.

## !, bounds, indices, elems, assocs {#entry-2}

```haskell
(!) :: Ix i => Array i e -> i -> e; bounds :: Array i e -> (i,i)
```

Read an element or inspect bounds, indices, values, and index/value pairs.

For example, `(listArray (1,3) [10,20,30] :: Array Int Int) ! 2` gives `20`.

Out-of-range access fails. A bounds check does not prove a missing element was initialized.

## //, accum {#entry-3}

```haskell
(//) :: Ix i => Array i e -> [(i,e)] -> Array i e
```

Produce an updated immutable array; accum combines updates with an operation.

For example, `elems ((listArray (0,1) [10,20] :: Array Int Int) // [(1,99)])` gives `[10,99]`.

The original array remains unchanged. Repeated bulk copying may call for a mutable-array algorithm.

## accumArray, ixmap {#entry-4}

```haskell
accumArray :: Ix i => (e -> a -> e) -> e -> (i,i) -> [(i,a)] -> Array i e
```

Build by combining duplicate associations; ixmap maps new indices into an existing array.

For example, `elems (accumArray (+) 0 (1,3) [(1,2),(1,4)] :: Array Int Int)` gives `[6,0,0]`.

The combining function determines duplicate behavior. Every generated source index in ixmap must be valid.

## Usage and best practices

Use arrays when fixed bounds and indexed access suit the problem; use lists for sequential generation or maps for sparse arbitrary keys. The module reexports [Data.Ix](/library/data-ix).


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`!` · `//` · `Array` · `accum` · `accumArray` · `array` · `assocs` · `bounds` · `elems` · `indices` · `ixmap` · `listArray`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch14.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
