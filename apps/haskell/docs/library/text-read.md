# Text.Read

Parse complete Haskell-style values without relying on partial read.

**Scope:** Modern base. **Package:** `base`.

Use readMaybe for an optional parsed value or readEither for a diagnostic. Specify the target type explicitly at an input boundary.

## Import and explore

```haskell
import Text.Read
```

This is an import fragment. In GHCi use `:browse Text.Read` to see your installed version. Examples below assume this import and Prelude.

## readMaybe, readEither {#entry-1}

```haskell
readMaybe :: Read a => String -> Maybe a; readEither :: Read a => String -> Either String a
```

Require a complete parse while tolerating Haskell lexical whitespace.

For example, `readMaybe "42x" :: Maybe Int` gives `Nothing`.

These use Read syntax, not a custom decimal/JSON/protocol grammar. For exact grammar or bounded lexical forms write/use an appropriate parser.

## Usage and best practices

`readMaybe " 42 " :: Maybe Int` is Just 42. Parsing is only the first step: validate range and domain constraints afterward. The module also exposes ReadPrec/ReadS parser machinery; custom Read instances should follow the primary Haddock contract.

## Sources and related guides

[Primary module reference](https://hackage.haskell.org/package/base/docs/Text-Read.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
