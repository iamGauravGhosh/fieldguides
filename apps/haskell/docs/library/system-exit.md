# System.Exit

Return meaningful process status codes and stop with an IO action.

**Scope:** Haskell 2010. **Package:** `base`.

Exit status is a contract with shells and calling programs. ExitSuccess means success; ExitFailure carries a nonzero failure code.

## Import and explore

```haskell
import System.Exit
```

This is an import fragment. In GHCi use `:browse System.Exit` to see your installed version. Examples below assume this import and Prelude.

## ExitCode, ExitSuccess, ExitFailure, exitWith {#entry-1}

```haskell
exitWith :: ExitCode -> IO a
```

Terminate with a specified status; polymorphic result means this action does not return normally.

For example, `exitWith (ExitFailure 2)` gives `process exits unsuccessfully with code 2`.

Use a positive portable nonzero code for failure; OS-specific ranges and truncation can differ.

## exitSuccess, exitFailure {#entry-2}

```haskell
exitSuccess, exitFailure :: IO a
```

Terminate with success or a default failure status.

For example, `exitSuccess` gives `process exits successfully`.

Do not use exitFailure for an expected optional result inside a reusable library; return an error to the caller.

## Usage and best practices

Write diagnostic text to stderr, then exit unsuccessfully at the executable boundary. Pure functions cannot call exitWith without changing their type to IO. `return` does not terminate a process or return early.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`ExitCode` · `ExitFailure` · `ExitSuccess` · `exitFailure` · `exitSuccess` · `exitWith`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch40.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
