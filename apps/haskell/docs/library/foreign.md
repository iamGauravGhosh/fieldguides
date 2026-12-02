# Foreign

A convenience facade reexporting the standard foreign pointer, storage, allocation, and marshaling modules.

**Scope:** Haskell 2010. **Package:** `base`.

Use focused imports for clarity. Importing Foreign does not establish ownership for any pointer.

## Import and explore

```haskell
import Foreign
```

This is an import fragment. In GHCi use `:browse Foreign` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## Ptr, nullPtr, alloca, peek, poke {#entry-1}

```haskell
alloca :: Storable a => (Ptr a -> IO b) -> IO b
```

Allocate temporary space, write a value, and read it while the pointer is valid.

For example, `alloca (\p -> poke p (42 :: Int) >> peek p)` gives `returns 42`.

The pointer is invalid after the callback. Foreign reexports Data.Int, Data.Word, Data.Bits, and the foreign-memory modules.

## Usage and best practices

Choose individual submodules when teaching or exposing a library API. Temporary buffers must not escape their callbacks.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.



## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch24.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
