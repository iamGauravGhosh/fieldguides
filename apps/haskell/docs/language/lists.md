# Lists, tuples, and comprehensions

A list holds elements of one type and supports efficient prepending and sequential traversal. A tuple has a fixed number of positions which may have different types.

```text [GHCi transcript]
ghci> 0 : [1,2]
[0,1,2]
ghci> [1,2] ++ [3,4]
[1,2,3,4]
ghci> [n * n | n <- [1..6], even n]
[4,16,36]
ghci> [(x,y) | x <- [1,2], y <- ['a','b']]
[(1,'a'),(1,'b'),(2,'a'),(2,'b')]
```

A comprehension has an output expression and generators/filters. Generators run left to right; later ones can depend on earlier values. A failed pattern in a comprehension discards that element.

## Ranges and infinite lists

`[1..5]` is inclusive; `[1,3..9]` uses a step of two; `[5,4..1]` descends. `[5..1]` is empty, not descending. Floating ranges can surprise because of rounding. Prefer integral indices with a conversion.

`take 4 [1..]` produces `[1,2,3,4]`. `length [1..]` never returns. Functions such as `sort`, `reverse`, and `last` generally need finite input. Do not print an infinite list without a bound.

## Empty lists and cost

Use `case xs of [] -> ...; y:ys -> ...` rather than unchecked `head` and `tail`. Indexing `xs !! n` walks the list and fails on negative/out-of-range indices. Repeated random access suggests a different data structure.

`(x:xs)` costs constant time to construct. `xs ++ ys` copies the spine of `xs`; repeated appends to a growing left side can be quadratic. Accumulate by prepending and reverse once, or use an appropriate builder.

Tuples are useful for small anonymous groups: `fst ("Ada", 36)` is `"Ada"`. A named record is clearer when several fields have domain meaning. See [data types](./data-types) and [Data.List](../library/data-list).
