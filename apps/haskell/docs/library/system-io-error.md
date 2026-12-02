# System.IO.Error

Create, inspect, catch, and rethrow IO-specific exceptions.

**Scope:** Haskell 2010. **Package:** `base`.

IO errors include absent files, permission errors, and end-of-file. This module addresses IO errors, not every exception that can occur in Haskell.

## Import and explore

```haskell
import System.IO.Error
```

This is an import fragment. In GHCi use `:browse System.IO.Error` to see your installed version. Examples below assume this import and Prelude.

## IOError, ioError, userError, tryIOError, catchIOError {#entry-1}

```haskell
tryIOError :: IO a -> IO (Either IOError a); catchIOError :: IO a -> (IOError -> IO a) -> IO a
```

Run an action and return/handle an IO failure; userError constructs an application IO error.

For example, `tryIOError (ioError (userError "bad input")) :: IO (Either IOError ())` gives `returns Left with an IO error`.

Handlers do not automatically force lazy results; errors can appear during later consumption.

## isAlreadyExistsError, isDoesNotExistError, isAlreadyInUseError, isFullError, isEOFError, isIllegalOperation, isPermissionError, isUserError {#entry-2}

```haskell
isEOFError, isDoesNotExistError :: IOError -> Bool
```

Classify an IO error before choosing a recovery action.

For example, `isUserError (userError "bad")` gives `True`.

Handle only conditions you can recover from; preserve unexpected failures with ioError.

## ioeGetErrorType, ioeGetLocation, ioeGetErrorString, ioeGetHandle, ioeGetFileName {#entry-3}

```haskell
ioeGetErrorString :: IOError -> String; ioeGetFileName :: IOError -> Maybe FilePath
```

Extract error context for reporting or structured handling.

For example, `ioeGetErrorString (userError "bad")` gives `"bad"`.

Do not parse human-readable messages to infer the error category.

## ioeSetErrorType, ioeSetLocation, ioeSetErrorString, ioeSetHandle, ioeSetFileName, annotateIOError {#entry-4}

```haskell
ioeSetErrorString :: IOError -> String -> IOError
```

Attach context to an error while retaining a structured IO error value.

For example, `ioeGetErrorString (ioeSetErrorString (userError "old") "new")` gives `"new"`.

Annotations should add useful context without exposing sensitive file paths or input unnecessarily.

## IOErrorType, mkIOError, alreadyExistsErrorType, doesNotExistErrorType, alreadyInUseErrorType, fullErrorType, eofErrorType, illegalOperationErrorType, permissionErrorType, userErrorType {#entry-5}

```haskell
mkIOError :: IOErrorType -> String -> Maybe Handle -> Maybe FilePath -> IOError
```

Construct an error from its category, location, optional handle, and optional path.

For example, `isEOFError (mkIOError eofErrorType "reader" Nothing Nothing)` gives `True`.

Use actual OS errors where possible; constructing one does not perform any filesystem operation.

## isAlreadyExistsErrorType, isDoesNotExistErrorType, isAlreadyInUseErrorType, isFullErrorType, isEOFErrorType, isIllegalOperationErrorType, isPermissionErrorType, isUserErrorType {#entry-6}

```haskell
isEOFErrorType :: IOErrorType -> Bool
```

Classify an IOErrorType directly rather than an entire exception.

For example, `isEOFErrorType eofErrorType` gives `True`.

Category availability and platform details may vary; callers should not assume an exhaustive OS error taxonomy.

## Historical catch and try names {#historical}

The Report exports IO-specific `catch` and `try`. In current base use catchIOError/tryIOError here, or Control.Exception.catch/try with an explicit exception type. An unqualified `catch` can otherwise suggest broader behavior than the historical IO-error-only contract. A handler around lazy acquisition still does not force the returned data.

## Usage and best practices

Prefer withFile/bracket for cleanup and a handler at an application boundary for reporting. A successful existence test does not guarantee a later open succeeds; attempt the operation and handle its result.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`IOError` · `IOErrorType` · `alreadyExistsErrorType` · `alreadyInUseErrorType` · `annotateIOError` · `catch` · `doesNotExistErrorType` · `eofErrorType` · `fullErrorType` · `illegalOperationErrorType` · `ioError` · `ioeGetErrorString` · `ioeGetFileName` · `ioeGetHandle` · `isAlreadyExistsError` · `isAlreadyInUseError` · `isDoesNotExistError` · `isEOFError` · `isFullError` · `isIllegalOperation` · `isPermissionError` · `isUserError` · `mkIOError` · `permissionErrorType` · `try` · `userError` · `userErrorType`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch42.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
