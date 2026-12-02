# Understand common compiler errors

Read the first error, its source location, and the expected/actual types. Later messages may be consequences of that first problem.

| Message or symptom | Likely cause | A useful next step |
| --- | --- | --- |
| Couldn't match `Int` with `[Char]` | A number is used where text is expected | Use `show n` when displaying a number. |
| Couldn't match `IO String` with `String` | An action is used as its result | Inside `do`, use `line <- getLine`. |
| No instance for `Num String` | An overloaded literal/operator got the wrong type | Inspect nearby annotations and argument order. |
| Ambiguous type variable | The compiler cannot select a type/instance | Annotate the result or expression, e.g. `readMaybe s :: Maybe Int`. |
| Variable not in scope | A name is misspelled, out of scope, or not imported | Check module exports and import lists. |
| Could not find module | The package is missing or undeclared | Add its package to `build-depends`; use `cabal repl`. |
| Parse error on input | Indentation, punctuation, or an earlier incomplete expression | Check the preceding line and layout columns. |
| Non-exhaustive patterns | A function omitted a constructor or empty input | Handle the missing case; avoid a catch-all that hides useful distinctions. |

## A concrete repair

This declaration is wrong: `greeting = "Age: " ++ (42 :: Int)`. `++` joins lists, and `Int` is not a list. The repaired fragment is:

```haskell
greeting :: String
greeting = "Age: " ++ show (42 :: Int)
```

Its value is `"Age: 42"`. `show` turns a displayable value into text; it is not a general serialization format.

In GHCi, use `:type expression`, `:info Name`, and `:reload`. Reduce the failing code to one declaration with an explicit signature. Typed holes such as `_result` can ask GHC for the required type while editing; replace them before shipping. Error wording varies across GHC releases.
