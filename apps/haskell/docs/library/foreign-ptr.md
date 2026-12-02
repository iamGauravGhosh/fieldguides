# Foreign.Ptr

Raw data pointers, function pointers, address arithmetic, and nullable sentinels.

**Scope:** Haskell 2010. **Package:** `base`.

Ptr a carries an element type for type checking, but no ownership, bounds, initialization, or lifetime evidence.

## Import and explore

```haskell
import Foreign.Ptr
```

This is an import fragment. In GHCi use `:browse Foreign.Ptr` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## Ptr, nullPtr, castPtr, plusPtr, alignPtr, minusPtr {#entry-1}

```haskell
plusPtr :: Ptr a -> Int -> Ptr b; minusPtr :: Ptr a -> Ptr b -> Int
```

Represent addresses, change the type interpretation, or move/compare byte offsets.

For example, `nullPtr == (nullPtr :: Ptr Int)` gives `True`.

plusPtr uses bytes; advancePtr uses elements. Address arithmetic and casts never validate the resulting storage.

## FunPtr, nullFunPtr, castFunPtr, castFunPtrToPtr, castPtrToFunPtr, freeHaskellFunPtr {#entry-2}

```haskell
freeHaskellFunPtr :: FunPtr a -> IO ()
```

Represent C function pointers and free callbacks created by a Haskell wrapper import.

For example, `nullFunPtr == (nullFunPtr :: FunPtr (IO ()))` gives `True`.

Only free wrapper-created Haskell callback pointers with freeHaskellFunPtr. Keep callback lifetime longer than every C use.

## IntPtr, WordPtr, ptrToIntPtr, intPtrToPtr, ptrToWordPtr, wordPtrToPtr {#entry-3}

```haskell
ptrToWordPtr :: Ptr a -> WordPtr
```

Convert pointers to integer types intended to represent pointer values.

For example, `wordPtrToPtr (ptrToWordPtr (nullPtr :: Ptr Int)) == (nullPtr :: Ptr Int)` gives `True`.

These operations also appear in the Report. Converting an arbitrary integer does not produce a usable pointer.

## Usage and best practices

Never use Eq/Ord on pointer values as proof that memory is allocated. Follow the owner API and ABI rules, and use managed/scoped wrappers when possible.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`FunPtr` · `IntPtr` · `Ptr` · `WordPtr` · `alignPtr` · `castFunPtr` · `castFunPtrToPtr` · `castPtr` · `castPtrToFunPtr` · `freeHaskellFunPtr` · `intPtrToPtr` · `minusPtr` · `nullFunPtr` · `nullPtr` · `plusPtr` · `ptrToIntPtr` · `ptrToWordPtr` · `wordPtrToPtr`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch35.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
