# Recursion and structural thinking

A recursive function solves a problem by calling itself on a smaller part, or produces a result piece before continuing.

```haskell
count :: [a] -> Integer
count [] = 0
count (_:xs) = 1 + count xs

safeMaximum :: Ord a => [a] -> Maybe a
safeMaximum [] = Nothing
safeMaximum (x:xs) = Just (go x xs)
  where
    go best [] = best
    go best (y:ys) = go (max best y) ys
```

These declarations yield `count "abc" == 3`, `safeMaximum [] == Nothing`, and `safeMaximum [3,1,4] == Just 4`. The list gets shorter at each step. Infinite input does not yield a final count or maximum.

## Prefer a standard combinator when it fits

`map` transforms elements, `filter` keeps matching elements, and `foldr` replaces the empty/cons structure with another operation. A scalar strict reduction usually wants `Data.List.foldl'`. Writing recursion explicitly is useful when the control flow does not fit a familiar pattern.

## Productive recursion

```haskell
ones :: [Integer]
ones = 1 : ones
```

`take 4 ones` is `[1,1,1,1]`. This recursive definition can expose each next constructor without needing the whole list. In contrast, `loop = loop` cannot expose a result. Recursion is not necessarily a loop that evaluates everything before returning.

Tail recursion alone does not ensure constant memory in a lazy language: an accumulator can hold deferred work. See [laziness and strictness](./laziness) before optimizing large folds.
