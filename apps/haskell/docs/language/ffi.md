# The foreign function interface

Haskell 2010 includes an FFI for calling C. This is an advanced boundary: pointer validity, sizes, ownership, and C calling conventions remain your responsibility.

```haskell [CAbs.hs]
{-# LANGUAGE ForeignFunctionInterface #-}
module Main where

import Foreign.C.Types (CInt(..))

foreign import ccall unsafe "stdlib.h abs" c_abs :: CInt -> CInt

main :: IO ()
main = print (c_abs (-7))
```

Compile with `ghc CAbs.hs -o cabs`; output is `7`. The pure signature is justified because C `abs` is deterministic and has no relevant side effects for this valid input. Do not pass the most negative `CInt`: its positive value is not representable. Foreign calls with effects need an `IO` result.

## Safe and unsafe calls

`unsafe` is suitable for short calls which do not call back into Haskell. `safe` permits callbacks and is appropriate for many blocking calls. These annotations affect runtime interaction; neither one validates pointers or prevents C memory corruption. Threaded runtime behavior and capabilities matter for blocking/concurrent work; consult the GHC FFI guide.

## Marshaling and lifetime

Use `CInt`, `CSize`, and related `Foreign.C.Types` types to match C ABI types. Use `withCString`, `withArray`, or `alloca` for scoped temporary buffers. Do not return their pointers to callers for later use. C strings stop at NUL and may use a locale encoding rather than UTF-8.

A `ForeignPtr` can associate managed lifetime with foreign storage, but a finalizer is not prompt resource release. `StablePtr` keeps a Haskell value reachable across foreign calls and must eventually be freed. The [foreign library guides](../library/foreign) explain each module separately.
