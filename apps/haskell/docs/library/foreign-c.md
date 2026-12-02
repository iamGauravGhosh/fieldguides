# Foreign.C

A convenience facade for C-compatible types, strings, and errno handling.

**Scope:** Haskell 2010. **Package:** `base`.

It reexports Foreign.C.Types, Foreign.C.String, and Foreign.C.Error. The names are conveniences; ABI and encoding contracts still apply.

## Import and explore

```haskell
import Foreign.C
```

This is an import fragment. In GHCi use `:browse Foreign.C` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## CInt, CString, withCString, peekCString {#entry-1}

```haskell
withCString :: String -> (CString -> IO a) -> IO a
```

Prepare a temporary C string for a callback.

For example, `withCString "hello" peekCString` gives `returns "hello"`.

The encoded buffer ends at NUL and is freed after the callback. Do not retain it in C.

## Usage and best practices

Use Foreign.C.Types for the actual C types, not an assumed Int/Word substitute. See each reexported module for detailed contracts.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.



## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch25.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
