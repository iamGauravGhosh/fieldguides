# Foldable and Traversable

These classes extend familiar list operations to other structures. They are part of modern `base`; the Haskell 2010 Prelude has narrower operations.

## Reduce values with Foldable

```text [GHCi transcript]
ghci> sum (Just 4)
4
ghci> sum (Nothing :: Maybe Int)
0
ghci> foldMap (:[]) (Just 'x')
"x"
```

`foldMap` maps each element into a monoid and combines the results. For lists the traversal order is left to right. For `Maybe`, there are zero or one elements. For tuples, Foldable acts on the last type parameter: `sum ("label", 4)` is `4`, not a count of both fields.

## Traverse while combining effects

```text [GHCi transcript]
ghci> import Text.Read (readMaybe)
ghci> traverse readMaybe ["10","20"] :: Maybe [Int]
Just [10,20]
ghci> traverse readMaybe ["10","oops"] :: Maybe [Int]
Nothing
```

`traverse :: (Traversable t, Applicative f) => (a -> f b) -> t a -> f (t b)` changes values while preserving the structure's shape on success. `sequenceA` flips `t (f a)` into `f (t a)`.

For IO, `traverse print [1,2]` prints each number and collects `[(),()]`. Use `Data.Foldable.traverse_ print [1,2]` to avoid collecting unused results. This is sequential IO; traversal does not imply concurrency.

Prefer `foldl'` for finite strict scalar reductions, `foldr` for constructing lazy output or short-circuiting, and `traverse` when each element produces an effect. [Control.Monad](../library/control-monad) documents the related `mapM`, `sequence`, `filterM`, and `foldM` functions.
