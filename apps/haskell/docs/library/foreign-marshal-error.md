# Foreign.Marshal.Error

Turn foreign sentinel results into IO errors or provide defaults for IO failures.

**Scope:** Haskell 2010. **Package:** `base`.

These helpers express a documented C return convention. They do not discover the right convention automatically.

## Import and explore

```haskell
import Foreign.Marshal.Error
```

This is an import fragment. In GHCi use `:browse Foreign.Marshal.Error` to see your installed version. Examples below assume this import and Prelude. Foreign-memory examples also use `Foreign` (for Ptr, allocation, peek/poke, arrays, and nullPtr), `Foreign.C.String` for string helpers, and `Data.Int`/`Data.Word` for fixed-width types. Add those focused imports when copying a fragment; qualify names if imports conflict.

## throwIf, throwIf_, throwIfNeg, throwIfNeg_, throwIfNull {#entry-1}

```haskell
throwIf :: (a -> Bool) -> (a -> String) -> IO a -> IO a
```

Run an action and turn a matching result into a user IO error; variants check negative or null results.

For example, `throwIfNeg (const "negative") (pure (7 :: Int))` gives `returns 7`.

These helpers make message-based errors; use Foreign.C.Error when errno supplies the failure reason.

## void {#entry-2}

```haskell
void :: IO a -> IO ()
```

Run an IO action and discard its result. In current base this historical helper is deprecated in favor of the generalized Control.Monad.void. It does not cancel the action or suppress exceptions.

For example, `Foreign.Marshal.Error.void (pure (3 :: Int))` yields `()` in IO.

## Usage and best practices

Null handling is not full pointer validation. Keep the correct result predicate and error message close to the foreign declaration.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`throwIf` · `throwIfNeg` · `throwIfNeg_` · `throwIfNull` · `throwIf_` · `void`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch33.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
