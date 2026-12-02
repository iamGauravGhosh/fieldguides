# Decisions, patterns, and guards

`if` is an expression: both branches are required and must have the same type. Patterns inspect the shape of data. Guards choose a result using boolean conditions.

```haskell
firstOr :: a -> [a] -> a
firstOr fallback [] = fallback
firstOr _ (x:_) = x

shipping :: Int -> Maybe Int
shipping weight
  | weight < 0 = Nothing
  | weight <= 10 = Just 5
  | otherwise = Just 12
```

These declarations give `firstOr 0 [] == 0`, `firstOr 0 [8,9] == 8`, and `shipping (-1) == Nothing`. `_` ignores a value. `(x:xs)` matches a nonempty list: head and remaining list.

## Case inside another expression

```haskell
describe :: Maybe String -> String
describe name = case name of
  Nothing -> "No name"
  Just "" -> "Empty name"
  Just value -> "Hello, " ++ value
```

The first matching alternative wins. A catch-all before a specific case makes that case unreachable. Patterns can nest and use tuples or constructors; they do not run arbitrary comparisons. Use a guard for `n > 10` rather than trying to put it in a pattern.

## More pattern tools

An as-pattern, `whole@(x:xs)`, keeps both the entire value and its parts. A lazy pattern, `~(x,y)`, postpones checking the shape; a failure can surface later when a component is demanded. A wildcard does not validate the ignored value. Refutable patterns in `do` may invoke `fail`; handle expected failure explicitly instead.

Enable incomplete-pattern warnings. For `data Status = Waiting | Running | Done`, writing all three constructors makes future additions visible in compiler warnings. Use [Maybe/Either](./errors) for empty or invalid inputs.
