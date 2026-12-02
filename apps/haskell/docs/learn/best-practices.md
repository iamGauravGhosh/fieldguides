# Habits that make Haskell easier to maintain

## Put uncertainty in the result type

Return `Maybe` for expected absence and `Either Problem Value` for an expected failure with a reason. Pattern match on both cases. Avoid `head`, `fromJust`, `read`, and `error` on unchecked input. Exceptions are appropriate for exceptional IO failures; they do not replace domain validation.

## Keep a pure center and a small IO boundary

Parse and validate at the edge. Transform ordinary values in pure functions. Put terminal, file, network, and database operations in the outer layer. A pure function can be tested with simple inputs without arranging an environment.

```haskell
normalizeNames :: [String] -> [String]
normalizeNames = filter (not . null) . map unwords . map words
```

This declaration is a fragment. `normalizeNames ["  Ada  Lovelace ", "  "]` is `["Ada Lovelace"]`. It intentionally collapses all whitespace; do not use it for formats where spaces are meaningful.

## Choose data structures deliberately

Lists suit sequential processing; indexing is linear. Repeated `++` on a growing left operand is costly. `String` is a linked list of characters. For substantial text use `text`; for bytes use `bytestring`; for keyed lookups use `containers`. These packages are useful but are not Haskell 2010's standard library.

## Use the compiler as feedback

Enable `-Wall -Wcompat -Wincomplete-uni-patterns -Wincomplete-record-updates`. Warnings are helpful, not a proof of correctness. Avoid globally disabling warnings to finish an example. Keep imports explicit or qualified; export a small module interface.

## Measure before forcing evaluation

Laziness can save work and can retain work. Use `foldl'` for a strict scalar accumulation, but remember it forces only weak head normal form. Profile representative input before adding strictness everywhere. A record constructor evaluated to its outer shape can still contain unevaluated fields.

## Keep resources and dependencies bounded

Use `withFile` or `bracket` rather than manually pairing open and close. Declare every directly imported package in Cabal. Record the intended language edition and compiler in CI. Keep partial functions and hidden exceptions out of library interfaces where practical.

Read next: [laziness](../language/laziness), [testing](../ghc/testing), [exceptions](../language/exceptions).
