# Foreign.ForeignPtr

Managed references to foreign storage, with explicit pointer scopes and optional finalizers.

**Scope:** Haskell 2010. **Package:** `base`.

A ForeignPtr keeps foreign storage associated with a managed lifetime. It is not a bounds-checked pointer, and garbage collection does not guarantee prompt release.

## Import and explore

```haskell
import Foreign.ForeignPtr
```

This is an import fragment. In GHCi use `:browse Foreign.ForeignPtr` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## ForeignPtr, FinalizerPtr, newForeignPtr, newForeignPtr_, addForeignPtrFinalizer, finalizeForeignPtr {#entry-1}

```haskell
newForeignPtr_ :: Ptr a -> IO (ForeignPtr a); finalizeForeignPtr :: ForeignPtr a -> IO ()
```

Wrap foreign storage, optionally attach a foreign finalizer, or request finalization.

For example, `newForeignPtr_ nullPtr` gives `returns a wrapper around a null pointer`.

A wrapper without a finalizer does not free storage. Do not finalize while another user can access it.

## withForeignPtr, touchForeignPtr, castForeignPtr {#entry-2}

```haskell
withForeignPtr :: ForeignPtr a -> (Ptr a -> IO b) -> IO b
```

Keep managed storage alive while a callback uses its pointer; cast changes only the phantom element type.

For example, `withForeignPtr fp (\p -> pure (p == nullPtr))` gives `tests whether fp wraps null, when fp is defined`.

This is a fragment requiring a ForeignPtr named fp. Keep all pointer use inside the callback; a cast validates neither size nor alignment.

## mallocForeignPtr, mallocForeignPtrBytes, mallocForeignPtrArray, mallocForeignPtrArray0 {#entry-3}

```haskell
mallocForeignPtr :: Storable a => IO (ForeignPtr a)
```

Allocate managed foreign storage for one value, bytes, or an array.

For example, `mallocForeignPtr >>= (\fp -> withForeignPtr fp (\p -> poke p (3 :: Int) >> peek p))` gives `returns 3`.

Storage starts uninitialized. Array0 reserves space for one extra sentinel; it does not initialize that sentinel for you.

## Environment finalizers and raw access {#finalizers}

`FinalizerEnvPtr env a` is a finalizer function pointer which receives both an environment pointer and the storage pointer. `newForeignPtrEnv` and `addForeignPtrFinalizerEnv` attach such finalizers. The environment storage must remain valid until the finalizer runs; copying its address does not transfer or extend ownership.

`unsafeForeignPtrToPtr` appears in the Report; modern base provides unsafe access through Foreign.ForeignPtr.Unsafe. It does not keep the ForeignPtr alive across later use. Prefer withForeignPtr and keep pointer use inside its callback. touchForeignPtr is an advanced lifetime primitive, not a substitute for a well-scoped API.

## Usage and best practices

Use bracket/with-style APIs for resources requiring timely release, such as file handles. Avoid finalizers that assume a particular ordering or thread.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`FinalizerEnvPtr` · `FinalizerPtr` · `ForeignPtr` · `addForeignPtrFinalizer` · `addForeignPtrFinalizerEnv` · `castForeignPtr` · `finalizeForeignPtr` · `mallocForeignPtr` · `mallocForeignPtrArray` · `mallocForeignPtrArray0` · `mallocForeignPtrBytes` · `newForeignPtr` · `newForeignPtrEnv` · `newForeignPtr_` · `touchForeignPtr` · `unsafeForeignPtrToPtr` · `withForeignPtr`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch29.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
