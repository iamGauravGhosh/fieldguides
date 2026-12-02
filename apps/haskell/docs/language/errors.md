# Missing values and expected errors

An empty search result is normal data, not a crash. `Maybe a` means either `Nothing` or `Just a`. `Either e a` means either `Left e` (a reason) or `Right a` (success).

```haskell
import Text.Read (readMaybe)

positiveCount :: String -> Either String Int
positiveCount input = case readMaybe input of
  Nothing -> Left "Enter a whole number"
  Just n
    | n <= 0 -> Left "Count must be positive"
    | otherwise -> Right n
```

This fragment yields `positiveCount "3" == Right 3`, `positiveCount "0" == Left "Count must be positive"`, and `positiveCount "cat" == Left "Enter a whole number"`. The result annotation fixes the parser's target type to `Int`.

## Handle both outcomes

```haskell
report :: Either String Int -> String
report result = case result of
  Left problem -> "Invalid: " ++ problem
  Right n -> "Accepted " ++ show n
```

`report (positiveCount "3")` is `"Accepted 3"`. `either` and `maybe` provide compact eliminators when the branches are short. `fmap` transforms successful payloads without unpacking/repacking by hand.

Use a custom error data type instead of strings when callers need to distinguish problems reliably. Use `Either` with `do` to stop at the first failure; use a different validation structure if you need to collect all failures.

`error` and `undefined` have a type that can fit anywhere but fail when demanded. They are not substitutes for designing a result type. `fromJust` and `read` can hide the same problem. IO exceptions require [exception handling](./exceptions), not merely wrapping an action in `Just`.
