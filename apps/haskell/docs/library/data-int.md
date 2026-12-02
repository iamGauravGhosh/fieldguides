# Data.Int

Fixed-width signed integer types Int8, Int16, Int32, and Int64.

**Scope:** Haskell 2010. **Package:** `base`.

These are bounded integer types. Int is machine-sized, while Int8–Int64 specify widths. Use Integer when growing exact arithmetic is intended.

## Import and explore

```haskell
import Data.Int
```

This is an import fragment. In GHCi use `:browse Data.Int` to see your installed version. Examples below assume this import and Prelude.

## Int8, Int16, Int32, Int64 {#entry-1}

```haskell
minBound :: Bounded a => a; maxBound :: Bounded a => a
```

Use fixed-width signed types for explicitly bounded representations.

For example, `(minBound :: Int8, maxBound :: Int8)` gives `(-128,127)`.

Arithmetic can overflow. Converting a value with fromIntegral does not validate that it fits.

## Usage and best practices

Check a value's range before narrowing it: compare an Integer with `toInteger (minBound :: Int8)` and `toInteger (maxBound :: Int8)`. A fixed-width value does not imply a serialized byte order or an alignment convention.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`Int` · `Int16` · `Int32` · `Int64` · `Int8`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch18.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
