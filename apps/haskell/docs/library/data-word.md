# Data.Word

Unsigned machine-sized Word and fixed-width Word8, Word16, Word32, Word64.

**Scope:** Haskell 2010. **Package:** `base`.

Word8 is useful for byte values. Unsigned does not mean arbitrary precision: arithmetic wraps in the finite representation.

## Import and explore

```haskell
import Data.Word
```

This is an import fragment. In GHCi use `:browse Data.Word` to see your installed version. Examples below assume this import and Prelude.

## Word, Word8, Word16, Word32, Word64 {#entry-1}

```haskell
maxBound :: Bounded a => a
```

Represent a fixed range of nonnegative integral values.

For example, `(maxBound :: Word8)` gives `255`.

`(255 + 1 :: Word8)` is 0; `(0 - 1 :: Word8)` is 255. Validate before narrowing from a larger type.

## Usage and best practices

Use Data.Bits for masks and shifts. Distinguish a list of bytes from a text string: encoding and decoding need explicit rules. Packed bytes generally belong in the separate bytestring package.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`Word` · `Word16` · `Word32` · `Word64` · `Word8`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch23.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
