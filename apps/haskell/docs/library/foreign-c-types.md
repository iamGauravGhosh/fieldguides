# Foreign.C.Types

Haskell representations of C scalar ABI types.

**Scope:** Haskell 2010. **Package:** `base`.

Use these types at foreign imports/exports, including constructors in scope where GHC requires representation visibility.

## Import and explore

```haskell
import Foreign.C.Types
```

This is an import fragment. In GHCi use `:browse Foreign.C.Types` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## CChar, CSChar, CUChar, CShort, CUShort, CInt, CUInt, CLong, CULong, CLLong, CULLong {#entry-1}

```haskell
fromIntegral :: (Integral a, Num b) => a -> b
```

Match C signed/unsigned character and integer types through ABI-specific newtypes.

For example, `fromIntegral (42 :: Int) :: CInt` gives `42`.

C long and Haskell Int need not have the same width. Validate before narrowing.

## CPtrdiff, CSize, CWchar, CSigAtomic, CClock, CTime, CFloat, CDouble {#entry-2}

```haskell
realToFrac :: (Real a, Fractional b) => a -> b
```

Match size/difference, wide character, signal, clock/time, and floating C types.

For example, `realToFrac (3.5 :: Double) :: CDouble` gives `3.5`.

Availability/representation follows the target C implementation. Time and clock values are not interchangeable.

## Additional ABI types {#additional-abi}

`CIntPtr`/`CUIntPtr` match C integer types capable of holding pointer representations, and `CIntMax`/`CUIntMax` the widest standard integer types. `CFile`, `CFpos`, and `CJmpBuf` represent opaque C structures; pass pointers through the API that owns them rather than constructing their layout by hand. Availability and the right allocation strategy depend on the target C library. Do not assume that a Haskell Handle can be cast into a `FILE *`.

## Usage and best practices

Use a C header and generated bindings for layout-sensitive APIs. Storable sizeOf/alignment reveal storage requirements; they do not prove a struct has been modeled correctly.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`CChar` · `CClock` · `CDouble` · `CFile` · `CFloat` · `CFpos` · `CInt` · `CIntMax` · `CIntPtr` · `CJmpBuf` · `CLLong` · `CLong` · `CPtrdiff` · `CSChar` · `CShort` · `CSigAtomic` · `CSize` · `CTime` · `CUChar` · `CUInt` · `CUIntMax` · `CUIntPtr` · `CULLong` · `CULong` · `CUShort` · `CWchar`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch28.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
