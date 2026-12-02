# Foreign.Marshal

Convenience reexports for allocation, arrays, error helpers, and memory utilities.

**Scope:** Haskell 2010. **Package:** `base`.

This facade collects Foreign.Marshal.Alloc, Array, Error, and Utils. Prefer focused imports when ownership could be unclear.

## Import and explore

```haskell
import Foreign.Marshal
```

This is an import fragment. In GHCi use `:browse Foreign.Marshal` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## alloca, allocaArray, with, withArray {#entry-1}

```haskell
with :: Storable a => a -> (Ptr a -> IO b) -> IO b
```

Provide initialized temporary storage and run a callback.

For example, `with (9 :: Int) peek` gives `returns 9`.

All scoped buffers expire at callback exit. Use malloc/free only when foreign ownership needs an explicit longer lifetime.

## Historical unsafe local state {#historical}

The Report facade also exports `unsafeLocalState`, a restricted escape from IO intended for local foreign-memory computations with no observable effects. It is not a general way to read files or mutate shared state in a pure function. It is not exported by the modern facade in the same way; prefer a pure API or a correctly scoped IO function. This is historical coverage, not a recommended beginner tool.

## Usage and best practices

Allocation size, initialization, ownership transfer, and release must be documented at each FFI boundary. Reexports do not change the underlying rules.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`unsafeLocalState`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch30.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
