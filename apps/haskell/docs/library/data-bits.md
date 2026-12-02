# Data.Bits

Bit masks, shifts, rotations, and bit tests on integral representations.

**Scope:** Haskell 2010. **Package:** `base`.

Bit positions count from zero at the least significant bit. Give a concrete type, such as Word8, so width and signedness are explicit.

## Import and explore

```haskell
import Data.Bits
```

This is an import fragment. In GHCi use `:browse Data.Bits` to see your installed version. Examples below assume this import and Prelude.

## Bits, .&., .|., xor, complement {#entry-1}

```haskell
(.&.), (.|.), xor :: Bits a => a -> a -> a; complement :: Bits a => a -> a
```

Perform bitwise AND, OR, exclusive OR, or flip all bits.

For example, `(6 .&. 3) :: Int` gives `2`.

Do not confuse bitwise operations with boolean && and ||.

## bit, setBit, clearBit, complementBit, testBit {#entry-2}

```haskell
testBit :: Bits a => a -> Int -> Bool; setBit :: Bits a => a -> Int -> a
```

Construct a one-bit mask or test/change one position.

For example, `testBit (setBit (0 :: Int) 3) 3` gives `True`.

Validate nonnegative positions within the intended finite width.

## shift, shiftL, shiftR, rotate, rotateL, rotateR {#entry-3}

```haskell
shift :: Bits a => a -> Int -> a; rotate :: Bits a => a -> Int -> a
```

Shift bits or rotate around a finite representation; shift uses negative counts for the opposite direction.

For example, `shiftL (3 :: Int) 2` gives `12`.

Validate counts. Signed right shift can preserve the sign; rotations require a meaningful width.

## bitSize, isSigned, finiteBitSize, bitSizeMaybe, popCount {#entry-4}

```haskell
isSigned :: Bits a => a -> Bool; finiteBitSize :: FiniteBits a => a -> Int
```

Inspect width/signedness or count set bits in modern base.

For example, `popCount (15 :: Int)` gives `4`.

bitSize is deprecated in modern base. finiteBitSize requires a finite type; Integer is not fixed-width. Modern additions are outside the original Report.

## Usage and best practices

For a byte protocol use Word8 rather than relying on Int width. Bits alone does not specify byte order; encoding multi-byte integers requires an explicit endianness convention.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`.&.` · `.|.` · `Bits` · `bit` · `bitSize` · `clearBit` · `complement` · `complementBit` · `isSigned` · `rotate` · `rotateL` · `rotateR` · `setBit` · `shift` · `shiftL` · `shiftR` · `testBit` · `xor`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch15.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
