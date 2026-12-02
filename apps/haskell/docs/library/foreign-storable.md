# Foreign.Storable

Describe the size, alignment, and memory access for a foreign representation.

**Scope:** Haskell 2010. **Package:** `base`.

Storable connects a Haskell value type with a foreign storage representation. Instances must agree with the target ABI and their own size/alignment declarations.

## Import and explore

```haskell
import Foreign.Storable
```

This is an import fragment. In GHCi use `:browse Foreign.Storable` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## Storable, sizeOf, alignment {#entry-1}

```haskell
sizeOf, alignment :: Storable a => a -> Int
```

Report storage size in bytes and required alignment.

For example, `sizeOf (0 :: Int)` gives `the machine Int storage size in bytes`.

Do not hard-code this result as a portable C layout. The value argument usually selects the type.

## peek, poke, peekElemOff, pokeElemOff, peekByteOff, pokeByteOff {#entry-2}

```haskell
peek :: Storable a => Ptr a -> IO a; poke :: Storable a => Ptr a -> a -> IO ()
```

Read/write a value, or access element-based/byte-based offsets.

For example, `alloca (\p -> poke p (12 :: Int) >> peek p)` gives `returns 12`.

All accesses require live, sufficiently large, correctly aligned storage. Element and byte offsets are different units.

## Usage and best practices

Use a binding generator such as hsc2hs/c2hs for nontrivial C structs rather than guessing padding. Storable is not a safe serialization format for a network or portable file.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`Storable` · `alignment` · `peek` · `peekByteOff` · `peekElemOff` · `poke` · `pokeByteOff` · `pokeElemOff` · `sizeOf`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch37.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
