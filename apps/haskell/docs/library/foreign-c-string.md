# Foreign.C.String

Marshal NUL-terminated C strings and explicit-length string buffers.

**Scope:** Haskell 2010. **Package:** `base`.

CString is Ptr CChar. CStringLen pairs a pointer and length. Encoding follows the API/library environment; a C string is not automatically UTF-8.

## Import and explore

```haskell
import Foreign.C.String
```

This is an import fragment. In GHCi use `:browse Foreign.C.String` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## CString, CStringLen, peekCString, peekCStringLen {#entry-1}

```haskell
peekCString :: CString -> IO String; peekCStringLen :: CStringLen -> IO String
```

Copy a foreign string into a Haskell String, using NUL or explicit length.

For example, `withCString "hello" peekCString` gives `returns "hello"`.

Pointer and buffer size must be valid. Embedded NUL truncates peekCString; explicit-length variants preserve bounded data according to decoding.

## newCString, newCStringLen, withCString, withCStringLen {#entry-2}

```haskell
newCString :: String -> IO CString; withCString :: String -> (CString -> IO a) -> IO a
```

Allocate an owned C string or provide a scoped temporary one.

For example, `withCStringLen "hi" (\(_,n) -> pure n)` gives `returns the encoded length, 2 for ASCII hi`.

Free newCString/newCStringLen allocations with Foreign.Marshal.Alloc.free. Scoped pointers must not escape.

## CWString, CWStringLen, peekCWString, peekCWStringLen, newCWString, newCWStringLen, withCWString, withCWStringLen {#entry-3}

```haskell
withCWString :: String -> (CWString -> IO a) -> IO a
```

Use C wide-character buffers with equivalent ownership and length rules.

For example, `withCWString "hi" peekCWString` gives `returns "hi"`.

wchar_t width/encoding varies by platform; it is not a portable UTF-16 guarantee.

## Byte-oriented legacy strings and character casts {#legacy-strings}

The `peekCAString`, `peekCAStringLen`, `newCAString`, `newCAStringLen`, `withCAString`, and `withCAStringLen` family uses byte-oriented character conversion rather than a locale-aware multibyte encoding. For example, `withCAString "abc" peekCAString` returns `"abc"`. Validate representable input; this is not a UTF-8 encoder.

`castCharToCChar`, `castCharToCSChar`, `castCharToCUChar` and the reverse casts convert individual code-unit-sized values; they are not Unicode encoders. `charIsRepresentable` is a historical Report helper tied to the C string conversion environment; consult the installed version because not all Report helpers remain exported by current base.

## Usage and best practices

Prefer explicit lengths where supported. Passing embedded NUL through a NUL-terminated interface can change the value seen by C, so validate that input.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`CString` · `CStringLen` · `CWString` · `CWStringLen` · `castCCharToChar` · `castCSCharToChar` · `castCUCharToChar` · `castCharToCChar` · `castCharToCSChar` · `castCharToCUChar` · `charIsRepresentable` · `newCAString` · `newCAStringLen` · `newCString` · `newCStringLen` · `newCWString` · `newCWStringLen` · `peekCAString` · `peekCAStringLen` · `peekCString` · `peekCStringLen` · `peekCWString` · `peekCWStringLen` · `withCAString` · `withCAStringLen` · `withCString` · `withCStringLen` · `withCWString` · `withCWStringLen`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch27.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
