# Prelude

The automatically imported starting toolbox: values, comparisons, numbers, lists, and IO.

**Scope:** Haskell 2010. **Package:** `base`.

Prelude is normally imported implicitly. You can hide a conflicting name with `import Prelude hiding (lookup)`. The signatures here use modern GHC `base`; some are teaching specializations, explicitly identified below. See the dedicated list, number, and IO guides for deeper contracts.

## Import and explore

```haskell
import Prelude
```

This is an import fragment. In GHCi use `:browse Prelude` to see your installed version. Examples below assume this import and Prelude.

## id, const {#entry-1}

```haskell
id :: a -> a; const :: a -> b -> a
```

`id` returns its input; `const` keeps its first argument and ignores the second.

For example, `const 5 "ignored"` gives `5`.

Ignoring an argument means it need not be evaluated.

## fst, snd {#entry-2}

```haskell
fst :: (a,b) -> a; snd :: (a,b) -> b
```

Select the first or second component of a pair.

For example, `snd ("age",36)` gives `36`.

These operations are for pairs, not tuples of every size.

## curry, uncurry, flip {#entry-3}

```haskell
curry :: ((a,b) -> c) -> a -> b -> c; uncurry :: (a -> b -> c) -> (a,b) -> c
```

Switch between tupled/separate arguments; `flip` reverses two arguments.

For example, `uncurry (+) (3,4)` gives `7`.

`flip (-) 2 10` is `8`: it evaluates `10 - 2`.

## ., $ {#entry-4}

```haskell
(.) :: (b -> c) -> (a -> b) -> a -> c; ($) :: (a -> b) -> a -> b
```

Compose functions with `.`; use `$` to apply a function with low precedence.

For example, `(length . words) "one two"` gives `2`.

Parentheses may be clearer than a long chain of operators.

## ==, /=, compare {#entry-5}

```haskell
compare :: Ord a => a -> a -> Ordering
```

Test equality/inequality or return `LT`, `EQ`, or `GT`.

For example, `compare (3 :: Int) 5` gives `LT`.

Equality requires `Eq`; ordering requires `Ord`. Floating NaN breaks ordinary equality expectations.

## min, max {#entry-6}

```haskell
min, max :: Ord a => a -> a -> a
```

Choose the smaller or larger of two values.

For example, `max (3 :: Int) 8` gives `8`.

These operate on two values; `minimum`/`maximum` reduce a collection.

## not, &&, || {#entry-7}

```haskell
not :: Bool -> Bool; (&&), (||) :: Bool -> Bool -> Bool
```

Negate or combine booleans. AND and OR short circuit.

For example, `False && (error "unused" :: Bool)` gives `False`.

Numbers and lists are not implicitly converted to booleans.

## map, filter {#entry-8}

```haskell
map :: (a -> b) -> [a] -> [b]; filter :: (a -> Bool) -> [a] -> [a]
```

Transform every element or retain elements satisfying a predicate.

For example, `map (* 2) (filter odd [1..5])` gives `[2,6,10]`.

Both can produce output lazily; a filter may search forever for its next match.

## head, tail, last, init {#entry-9}

```haskell
head :: [a] -> a; tail :: [a] -> [a]
```

Select/drop an endpoint. `last` and `init` act at the end of a finite list.

For example, `tail [1,2,3]` gives `[2,3]`.

All four fail on an empty list. Prefer an exhaustive pattern or an explicit optional result.

## null, length {#entry-10}

```haskell
null :: Foldable t => t a -> Bool; length :: Foldable t => t a -> Int
```

Test emptiness or count a finite structure. Report signatures are list-only.

For example, `null ([] :: [Int])` gives `True`.

`length` returns bounded `Int`; it cannot finish on an infinite list.

## ++, concat, concatMap {#entry-11}

```haskell
(++) :: [a] -> [a] -> [a]; concatMap :: Foldable t => (a -> [b]) -> t a -> [b]
```

Append lists, flatten one level, or map then flatten.

For example, `concatMap (\n -> [n,n]) [1,2]` gives `[1,1,2,2]`.

Repeated appending on the left can be quadratic. `concat` removes one list layer.

## reverse, take, drop, splitAt {#entry-12}

```haskell
splitAt :: Int -> [a] -> ([a],[a])
```

Reverse a finite list, take/drop a prefix, or return both pieces.

For example, `splitAt 2 [10,20,30]` gives `([10,20],[30])`.

Negative take/drop counts act like zero. `reverse` needs the end of its input.

## takeWhile, dropWhile, span, break {#entry-13}

```haskell
span :: (a -> Bool) -> [a] -> ([a],[a])
```

Split at the first predicate failure (`span`) or first success (`break`).

For example, `span (< 3) [1,2,4,1]` gives `([1,2],[4,1])`.

These inspect a prefix, unlike `filter`, which examines every element.

## elem, notElem, lookup, !! {#entry-14}

```haskell
lookup :: Eq a => a -> [(a,b)] -> Maybe b
```

Search by equality; `lookup` returns the first matching association.

For example, `lookup "Ada" [("Ada",36)]` gives `Just 36`.

`!!` is linear and fails for invalid indices. `elem` and `notElem` can diverge if no result is found in infinite input.

## foldr, foldl, foldr1, foldl1 {#entry-15}

```haskell
foldr :: Foldable t => (a -> b -> b) -> b -> t a -> b
```

Reduce a structure; `foldr` associates right, `foldl` left.

For example, `foldr (:) [] [1,2,3]` gives `[1,2,3]`.

The `1` variants require nonempty input. For a finite strict scalar reduction use `Data.List.foldl'`.

## scanl, scanr, scanl1, scanr1 {#entry-16}

```haskell
scanl :: (b -> a -> b) -> b -> [a] -> [b]
```

Keep the intermediate fold results, including the initial seed for seeded variants.

For example, `scanl (+) 0 [1,2,3]` gives `[0,1,3,6]`.

`scanl1 []` and `scanr1 []` are empty, unlike the partial `foldl1`/`foldr1` reductions.

## and, or, any, all {#entry-17}

```haskell
any, all :: Foldable t => (a -> Bool) -> t a -> Bool
```

Combine booleans or test predicates across a structure.

For example, `all even [2,4,6]` gives `True`.

`all p []` and `and []` are True; `any p []` and `or []` are False.

## sum, product, minimum, maximum {#entry-18}

```haskell
sum, product :: (Foldable t, Num a) => t a -> a
```

Add/multiply values; select extrema using `Ord`.

For example, `sum [1..5]` gives `15`.

`minimum` and `maximum` require nonempty finite input. `sum []` is 0; `product []` is 1.

## iterate, repeat, replicate, cycle {#entry-19}

```haskell
iterate :: (a -> a) -> a -> [a]; replicate :: Int -> a -> [a]
```

Generate repeated or successive values.

For example, `take 4 (iterate (*2) 1)` gives `[1,2,4,8]`.

`repeat` and nonempty `cycle` are infinite. `cycle []` fails. Negative replicate counts give an empty list.

## zip, zip3, zipWith, zipWith3, unzip, unzip3 {#entry-20}

```haskell
zipWith :: (a -> b -> c) -> [a] -> [b] -> [c]
```

Pair or combine corresponding elements; unzip reverses tuple grouping.

For example, `zipWith (+) [1,2] [10,20,30]` gives `[11,22]`.

Zipping stops at the shortest input; extra values are silently dropped.

## lines, words, unlines, unwords {#entry-21}

```haskell
words :: String -> [String]; unwords :: [String] -> String
```

Split text at line boundaries or whitespace; join with newlines or spaces.

For example, `words "  one  two\n"` gives `["one","two"]`.

`words` discards whitespace. `unlines` appends a newline after every line; line-ending handling is not a CSV parser.

## show, shows, showsPrec, showList, ShowS {#entry-22}

```haskell
show :: Show a => a -> String; shows :: Show a => a -> ShowS
```

Produce Haskell-style display text. `ShowS` is `String -> String`, allowing composition without repeated left append.

For example, `show (Just (3 :: Int))` gives `"Just 3"`.

Use a defined serialization format for persistent or external data. `showsPrec` handles precedence; `showList` handles lists.

## read, reads, readsPrec, readList, ReadS, lex, readParen {#entry-23}

```haskell
reads :: Read a => ReadS a; type ReadS a = String -> [(a,String)]
```

Parse Haskell-style values. `reads` returns candidates plus unconsumed input; `read` demands a single complete parse.

For example, `reads "12rest" :: [(Int,String)]` gives `[(12,"rest")]`.

`read` is partial. Prefer `Text.Read.readMaybe`. `lex` and `readParen` are parser helpers, not general language parsers.

## seq, $!, error, undefined {#entry-24}

```haskell
seq :: a -> b -> b; ($!) :: (a -> b) -> a -> b
```

Demand weak head normal form; `error` and `undefined` fail when demanded.

For example, `seq (Just (error "inside")) 7` gives `7`.

WHNF does not force nested fields. Keep intentional failures out of normal input handling.

## fmap, <$>, pure, <*>, >>=, >>, return {#entry-25}

```haskell
fmap :: Functor f => (a -> b) -> f a -> f b
```

Map values or combine computations. `pure` and `return` inject values without printing or early exit.

For example, `fmap (+1) (Just 3)` gives `Just 4`.

Modern class hierarchy differs from Haskell 2010. See the effects guide before choosing an operator.

## putChar, putStr, putStrLn, print, getChar, getLine, getContents, interact {#entry-26}

```haskell
putStrLn :: String -> IO (); getLine :: IO String
```

Read/write standard streams. `print` uses Show; `interact` transforms lazy stdin text.

For example, `putStrLn "hello"` gives `prints hello and a newline`.

Input can raise IO exceptions. Lazy input is consumed on demand, not necessarily during acquisition.

## readFile, writeFile, appendFile, readIO, readLn, ioError, userError {#entry-27}

```haskell
readFile :: FilePath -> IO String; writeFile :: FilePath -> String -> IO ()
```

Read/write whole text files or parse input inside IO; create/raise IO errors.

For example, `writeFile "note.txt" "hello\n"` gives `writes a file containing hello and a newline`.

`writeFile` truncates an existing file. `readFile` is lazy; `readLn`/`readIO` can throw parsing errors.

## Usage and best practices

Read [numbers](/library/numbers) for all numeric class families and methods, [type classes](/language/type-classes) for the hierarchy, and [System.IO](/library/system-io) for stream contracts. Constructors and types such as `Bool`, `Maybe`, `Either`, `Ordering`, lists, tuples, and `IO` are explained in [types](/language/types) and [data types](/language/data-types). Modern Prelude also exports Foldable/Traversable and Semigroup/Monoid operations; see their dedicated guides.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`Bool` · `EQ` · `Either` · `False` · `GT` · `Just` · `LT` · `Left` · `Maybe` · `Nothing` · `Ordering` · `Right` · `True`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch9.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
