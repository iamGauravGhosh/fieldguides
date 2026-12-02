# System.Environment

Read command-line arguments and environment variables.

**Scope:** Haskell 2010. **Package:** `base`.

Arguments are values passed after the executable name. They arrive as strings; parse and validate them before use. Environment variables can be absent and should not silently become required configuration.

## Import and explore

```haskell
import System.Environment
```

This is an import fragment. In GHCi use `:browse System.Environment` to see your installed version. Examples below assume this import and Prelude.

## getArgs, getProgName {#entry-1}

```haskell
getArgs :: IO [String]; getProgName :: IO String
```

Read the argument list (excluding the executable) and program name.

For example, `getArgs` gives `returns the current command-line arguments`.

The shell decides quoting before your program sees arguments; one quoted string can be one argument containing spaces.

## getEnv, lookupEnv {#entry-2}

```haskell
getEnv :: String -> IO String; lookupEnv :: String -> IO (Maybe String)
```

Read a named variable; modern lookupEnv represents absence without an exception.

For example, `lookupEnv "FIELDGUIDE_MISSING"` gives `Nothing when that variable is unset`.

getEnv throws when absent. lookupEnv is a modern base addition, not in the Report inventory.

## getEnvironment {#entry-3}

```haskell
getEnvironment :: IO [(String,String)]
```

Read all environment name/value pairs.

For example, `lookup "PATH" <$> getEnvironment` gives `an optional PATH value`.

Do not print all environment variables in logs: they may contain credentials.

## Usage and best practices

Use an exhaustive argument pattern for a small CLI, and an argument-parser package for a larger interface. Use getProgName in usage text without relying on its exact path spelling. [CLI recipe](/recipes/cli) shows parsing plus useful failure messages.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`getArgs` · `getEnv` · `getProgName`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch39.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
