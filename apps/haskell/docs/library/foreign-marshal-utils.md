# Foreign.Marshal.Utils

Temporary values, raw-byte operations, and common marshaling adapters.

**Scope:** Haskell 2010. **Package:** `base`.

Storage operations require valid sizes, alignment, and ownership. Copying bytes is not a type-safe conversion.

## Import and explore

```haskell
import Foreign.Marshal.Utils
```

This is an import fragment. In GHCi use `:browse Foreign.Marshal.Utils` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## with, new {#entry-1}

```haskell
with :: Storable a => a -> (Ptr a -> IO b) -> IO b; new :: Storable a => a -> IO (Ptr a)
```

Allocate initialized temporary or explicitly owned storage.

For example, `with (8 :: Int) peek` gives `returns 8`.

new allocations require free; with pointers expire after the callback.

## fromBool, toBool {#entry-2}

```haskell
fromBool :: Num a => Bool -> a; toBool :: (Eq a, Num a) => a -> Bool
```

Convert False/True to 0/1 and zero/nonzero to booleans.

For example, `toBool (2 :: Int)` gives `True`.

Confirm that the C API uses this convention; not every flag or result is a boolean.

## copyBytes, moveBytes, fillBytes {#entry-3}

```haskell
copyBytes, moveBytes :: Ptr a -> Ptr a -> Int -> IO (); fillBytes :: Ptr a -> Word8 -> Int -> IO ()
```

Copy nonoverlapping bytes, move potentially overlapping bytes, or fill a byte range.

For example, `allocaBytes 4 (\p -> fillBytes p 0 4)` gives `writes four zero bytes`.

The count is bytes. Zero bytes are not a universally valid representation for every Storable value.

## maybeNew, maybeWith, maybePeek {#entry-4}

```haskell
maybeWith :: (a -> (Ptr b -> IO c) -> IO c) -> Maybe a -> (Ptr b -> IO c) -> IO c
```

Bridge optional Haskell values to nullable pointers and back.

For example, `maybePeek peek (nullPtr :: Ptr Int)` gives `returns Nothing`.

Pointer presence does not prove validity. Some names are reexported by related marshaling modules.

## Many temporary values {#with-many}

`withMany` nests a with-style allocation over a list and passes the collected temporary results to a callback. For example, `withMany with ([1,2] :: [Int]) (mapM peek)` yields `[1,2]` in IO, with every temporary pointer valid during the callback. None may escape for later use. Very large lists produce deep resource nesting; use a contiguous array when the C API accepts one.

## Usage and best practices

Prefer typed peek/poke and scoped allocation; reserve byte copying for an explicitly documented representation.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`copyBytes` · `fromBool` · `maybeNew` · `maybePeek` · `maybeWith` · `moveBytes` · `new` · `toBool` · `with` · `withMany`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch34.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
