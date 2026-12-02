# Data.List

Sequential collection tools: transforming, grouping, sorting, searching, and combining lists.

**Scope:** Haskell 2010. **Package:** `base`.

Lists are linked sequences. An operation at the front is usually cheap; random access and repeated left append are not. Examples use finite input unless explicitly bounded with `take`. Prelude reexports many operations; this page concentrates on the additional tools.

## Import and explore

```haskell
import Data.List
```

This is an import fragment. In GHCi use `:browse Data.List` to see your installed version. Examples below assume this import and Prelude.

## foldl', foldl1' {#entry-1}

```haskell
foldl' :: (b -> a -> b) -> b -> [a] -> b
```

Reduce left to right while forcing each accumulator to WHNF.

For example, `foldl' (+) 0 [1..5]` gives `15`.

`foldl1'` requires nonempty input. A tuple accumulator can still contain deferred fields.

## intersperse, intercalate {#entry-2}

```haskell
intersperse :: a -> [a] -> [a]; intercalate :: [a] -> [[a]] -> [a]
```

Insert separators between elements or between lists before concatenation.

For example, `intercalate ", " ["Ada","Grace"]` gives `"Ada, Grace"`.

This does not escape delimiters; use a CSV library for actual CSV data.

## transpose, subsequences, permutations {#entry-3}

```haskell
transpose :: [[a]] -> [[a]]
```

Exchange rows and columns; enumerate subsequences or all permutations.

For example, `transpose [[1,2],[3,4]]` gives `[[1,3],[2,4]]`.

Ragged rows skip missing cells. Subsequence/permutation output grows exponentially/factorially.

## unfoldr {#entry-4}

```haskell
unfoldr :: (b -> Maybe (a,b)) -> b -> [a]
```

Build a list from a state; Nothing stops and Just supplies an item and next state.

For example, `unfoldr (\n -> if n == 0 then Nothing else Just (n,n-1)) 3` gives `[3,2,1]`.

The step must eventually stop or expose productive output.

## mapAccumL, mapAccumR {#entry-5}

```haskell
mapAccumL :: (acc -> x -> (acc,y)) -> acc -> [x] -> (acc,[y])
```

Thread state through a map, returning final state and mapped elements.

For example, `mapAccumL (\s x -> (s+x,s+x)) 0 [1,2,3]` gives `(6,[1,3,6])`.

The R variant threads from the right and can demand the end of finite input.

## stripPrefix, isPrefixOf, isSuffixOf, isInfixOf {#entry-6}

```haskell
stripPrefix :: Eq a => [a] -> [a] -> Maybe [a]
```

Remove a matching prefix, or test prefix/suffix/substring membership.

For example, `stripPrefix "pre" "prefix"` gives `Just "fix"`.

Suffix checks need the end of the haystack. Empty prefixes match.

## group, groupBy, inits, tails {#entry-7}

```haskell
group :: Eq a => [a] -> [[a]]; inits, tails :: [a] -> [[a]]
```

Group adjacent equal values or enumerate prefixes/suffixes, including empty ones.

For example, `group "aabba"` gives `["aa","bb","a"]`.

Grouping is adjacent, not global. For custom grouping, use an equivalence relation with `groupBy`.

## find, partition {#entry-8}

```haskell
find :: (a -> Bool) -> [a] -> Maybe a; partition :: (a -> Bool) -> [a] -> ([a],[a])
```

Get the first match, or split all elements into matching and nonmatching groups.

For example, `partition even [1,2,3,4]` gives `([2,4],[1,3])`.

`find` returns Nothing only after exhausting finite input.

## elemIndex, elemIndices, findIndex, findIndices {#entry-9}

```haskell
findIndex :: (a -> Bool) -> [a] -> Maybe Int
```

Return the first index or all indices matching a value/predicate, counting from zero.

For example, `elemIndices 'a' "banana"` gives `[1,3,5]`.

Indices are bounded Int and locating them is linear in the traversed prefix.

## nub, nubBy, delete, deleteBy, \\, deleteFirstsBy {#entry-10}

```haskell
nub :: Eq a => [a] -> [a]; delete :: Eq a => a -> [a] -> [a]
```

Remove duplicates keeping first occurrence, delete the first match, or subtract occurrences of another list.

For example, `delete 2 [1,2,2,3]` gives `[1,2,3]`.

`nub` is generally quadratic. List difference removes one occurrence for each right-side item. Custom equality should be an equivalence relation.

## union, unionBy, intersect, intersectBy {#entry-11}

```haskell
union, intersect :: Eq a => [a] -> [a] -> [a]
```

Set-like operations on lists which preserve list ordering/duplicate behavior.

For example, `intersect [1,1,2] [1]` gives `[1,1]`.

These are not mathematical sets: duplicates in the left input can survive. Use Data.Set for set semantics.

## sort, sortBy, insert, insertBy {#entry-12}

```haskell
sort :: Ord a => [a] -> [a]; sortBy :: (a -> a -> Ordering) -> [a] -> [a]
```

Stable sorting or insertion into an already sorted list.

For example, `sort [3,1,2,1]` gives `[1,1,2,3]`.

The comparison must be consistent. Sorting requires finite input. `insert` does not sort an unsorted input for you.

## maximumBy, minimumBy {#entry-13}

```haskell
maximumBy, minimumBy :: (a -> a -> Ordering) -> [a] -> a
```

Choose an extremum using a custom comparison.

For example, `maximumBy compare [3,1,4]` gives `4`.

Both are partial on empty input; ties follow the documented selection behavior of the particular function/version.

## zip4, zip5, zip6, zip7, zipWith4, zipWith5, zipWith6, zipWith7, unzip4, unzip5, unzip6, unzip7 {#entry-14}

```haskell
zip4 :: [a] -> [b] -> [c] -> [d] -> [(a,b,c,d)]
```

Generalize zipping/unzipping to larger tuples; zipWith variants combine corresponding values.

For example, `zip4 [1] [True] ['a'] ["x"]` gives `[(1,True,'a',"x")]`.

Zips stop at the shortest input. Large tuples are often clearer as a named record.

## genericLength, genericTake, genericDrop, genericSplitAt, genericIndex, genericReplicate {#entry-15}

```haskell
genericLength :: Num i => [a] -> i
```

Use a chosen numeric type for counts/indices rather than fixed Int.

For example, `genericLength "hello" :: Integer` gives `5`.

`genericIndex` still fails out of bounds and remains linear. A larger count type does not make lists random-access.

## Usage and best practices

Prelude operations are documented in [Prelude](/library/prelude), including map/filter, prefix operations, scans, folds, ranges, and zips up to three arguments. Prefer `sortBy (comparing field)` with `Data.Ord.comparing` for a clear record sort. For modern `sortOn` and `Data.List.NonEmpty`, consult your `base` version; they are useful additions outside the Report inventory.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`!!` · `++` · `\\` · `all` · `and` · `any` · `break` · `concat` · `concatMap` · `cycle` · `delete` · `deleteBy` · `deleteFirstsBy` · `drop` · `dropWhile` · `elem` · `elemIndex` · `elemIndices` · `filter` · `find` · `findIndex` · `findIndices` · `foldl` · `foldl'` · `foldl1` · `foldl1'` · `foldr` · `foldr1` · `genericDrop` · `genericIndex` · `genericLength` · `genericReplicate` · `genericSplitAt` · `genericTake` · `group` · `groupBy` · `head` · `init` · `inits` · `insert` · `insertBy` · `intercalate` · `intersect` · `intersectBy` · `intersperse` · `isInfixOf` · `isPrefixOf` · `isSuffixOf` · `iterate` · `last` · `length` · `lines` · `lookup` · `map` · `mapAccumL` · `mapAccumR` · `maximum` · `maximumBy` · `minimum` · `minimumBy` · `notElem` · `nub` · `nubBy` · `null` · `or` · `partition` · `permutations` · `product` · `repeat` · `replicate` · `reverse` · `scanl` · `scanl1` · `scanr` · `scanr1` · `sort` · `sortBy` · `span` · `splitAt` · `stripPrefix` · `subsequences` · `sum` · `tail` · `tails` · `take` · `takeWhile` · `transpose` · `unfoldr` · `union` · `unionBy` · `unlines` · `unwords` · `unzip` · `unzip3` · `unzip4` · `unzip5` · `unzip6` · `unzip7` · `words` · `zip` · `zip3` · `zip4` · `zip5` · `zip6` · `zip7` · `zipWith` · `zipWith3` · `zipWith4` · `zipWith5` · `zipWith6` · `zipWith7`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch20.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
