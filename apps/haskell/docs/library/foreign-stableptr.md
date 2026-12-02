# Foreign.StablePtr

Keep a Haskell value reachable while foreign code holds an opaque stable reference.

**Scope:** Haskell 2010. **Package:** `base`.

A StablePtr is an opaque handle to a Haskell value, not the address of the value and not a pointer C can dereference.

## Import and explore

```haskell
import Foreign.StablePtr
```

This is an import fragment. In GHCi use `:browse Foreign.StablePtr` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## StablePtr, newStablePtr, deRefStablePtr, freeStablePtr {#entry-1}

```haskell
newStablePtr :: a -> IO (StablePtr a); deRefStablePtr :: StablePtr a -> IO a
```

Create a stable reference, recover the value, and release the reference.

For example, `newStablePtr "Ada" >>= (\p -> deRefStablePtr p >>= (\x -> freeStablePtr p >> pure x))` gives `returns "Ada" on the successful path`.

Use bracket for exception safety. Do not dereference or free a stable pointer after it is freed.

## castStablePtrToPtr, castPtrToStablePtr {#entry-2}

```haskell
castStablePtrToPtr :: StablePtr a -> Ptr (); castPtrToStablePtr :: Ptr () -> StablePtr a
```

Pass an opaque stable handle through a C void-pointer slot.

For example, `castPtrToStablePtr (castStablePtrToPtr p)` gives `recovers p when p is a live StablePtr`.

This is a fragment requiring a live p; it does not permit casting arbitrary memory into a valid stable reference.

## Usage and best practices

Balance each newStablePtr with exactly one eventual freeStablePtr. Coordinate foreign callbacks so no callback uses the handle after release.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`StablePtr` · `castPtrToStablePtr` · `castStablePtrToPtr` · `deRefStablePtr` · `freeStablePtr` · `newStablePtr`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch36.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
