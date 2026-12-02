# Foreign.Marshal.Alloc

Allocate temporary or explicitly owned foreign memory.

**Scope:** Haskell 2010. **Package:** `base`.

Byte counts are bytes, not element counts. alloca-family callbacks provide temporary storage; malloc-family results require explicit release.

## Import and explore

```haskell
import Foreign.Marshal.Alloc
```

This is an import fragment. In GHCi use `:browse Foreign.Marshal.Alloc` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## alloca, allocaBytes {#entry-1}

```haskell
alloca :: Storable a => (Ptr a -> IO b) -> IO b; allocaBytes :: Int -> (Ptr a -> IO b) -> IO b
```

Allocate uninitialized memory valid only during a callback.

For example, `alloca (\p -> poke p (42 :: Int) >> peek p)` gives `returns 42`.

Initialize before reading; never retain the pointer beyond the callback.

## malloc, mallocBytes, realloc, reallocBytes, free, finalizerFree {#entry-2}

```haskell
malloc :: Storable a => IO (Ptr a); free :: Ptr a -> IO ()
```

Allocate/reallocate explicitly owned memory and release it with the matching allocator.

For example, `malloc >>= (\p -> poke p (5 :: Int) >> peek p >>= (\n -> free p >> pure n))` gives `returns 5 on the successful path`.

The teaching expression lacks exception cleanup; use bracket malloc free in real code. Reallocation may move storage and invalidates the old pointer on success.

## Usage and best practices

Validate byte-count arithmetic before allocation. Do not mix allocation/free families across an API unless explicitly documented as compatible.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`alloca` · `allocaBytes` · `finalizerFree` · `free` · `malloc` · `mallocBytes` · `realloc` · `reallocBytes`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch31.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
