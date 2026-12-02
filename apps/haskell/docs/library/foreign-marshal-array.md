# Foreign.Marshal.Array

Allocate, read, write, copy, and traverse foreign arrays.

**Scope:** Haskell 2010. **Package:** `base`.

These operations carry element counts, but pointers do not remember their bounds. A sentinel-terminated array also needs a reachable sentinel.

## Import and explore

```haskell
import Foreign.Marshal.Array
```

This is an import fragment. In GHCi use `:browse Foreign.Marshal.Array` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## allocaArray, allocaArray0, mallocArray, mallocArray0, reallocArray, reallocArray0 {#entry-1}

```haskell
allocaArray :: Storable a => Int -> (Ptr a -> IO b) -> IO b
```

Allocate space for element counts; 0 variants reserve one extra sentinel slot.

For example, `allocaArray 2 (\p -> pokeArray p ([10,20] :: [Int]) >> peekArray 2 p)` gives `returns [10,20]`.

An extra reserved slot is not an initialized sentinel. Validate counts and multiplication overflow.

## peekArray, peekArray0, pokeArray, pokeArray0 {#entry-2}

```haskell
peekArray :: Storable a => Int -> Ptr a -> IO [a]; pokeArray :: Storable a => Ptr a -> [a] -> IO ()
```

Copy between Haskell lists and a valid foreign buffer; 0 variants use a sentinel.

For example, `withArray ([1,2] :: [Int]) (peekArray 2)` gives `returns [1,2]`.

The destination must have enough space; a missing sentinel can cause an unbounded invalid read.

## newArray, newArray0, withArray, withArray0, withArrayLen, withArrayLen0 {#entry-3}

```haskell
withArrayLen :: Storable a => [a] -> (Int -> Ptr a -> IO b) -> IO b
```

Allocate initialized arrays with explicit ownership or temporary callback lifetime.

For example, `withArrayLen ([1,2,3] :: [Int]) (\n _ -> pure n)` gives `returns 3`.

Free newArray allocations with free. Length callback variants avoid separately recalculating the count.

## copyArray, moveArray, lengthArray0, advancePtr {#entry-4}

```haskell
advancePtr :: Storable a => Ptr a -> Int -> Ptr a
```

Copy arrays, move overlapping ranges, count to a sentinel, or advance by elements.

For example, `withArray ([1,2,3] :: [Int]) (\p -> peek (advancePtr p 1))` gives `returns 2`.

copyArray requires nonoverlap; use moveArray when overlap is possible. advancePtr does not check bounds.

## Usage and best practices

Keep length with the pointer in an application wrapper. Use explicit-length C APIs where possible, and distinguish element counts from byte counts.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`advancePtr` · `allocaArray` · `allocaArray0` · `copyArray` · `lengthArray0` · `mallocArray` · `mallocArray0` · `moveArray` · `newArray` · `newArray0` · `peekArray` · `peekArray0` · `pokeArray` · `pokeArray0` · `reallocArray` · `reallocArray0` · `withArray` · `withArray0` · `withArrayLen` · `withArrayLen0`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch32.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
