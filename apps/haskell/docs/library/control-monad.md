# Control.Monad

Sequence computations, repeat actions, guard alternatives, and combine dependent steps.

**Scope:** Haskell 2010. **Package:** `base`.

Modern GHC uses the Applicative/Functor superclass hierarchy and `MonadFail` for pattern failure. The Report's `Monad.fail` should not be used as a model for new instance design.

## Import and explore

```haskell
import Control.Monad
```

This is an import fragment. In GHCi use `:browse Control.Monad` to see your installed version. Examples below assume this import and Prelude.

## mapM, mapM_, forM, forM_ {#entry-1}

```haskell
mapM :: Monad m => (a -> m b) -> [a] -> m [b]
```

Run a computation for every list element; underscore variants discard results. Teaching list specialization; modern base can generalize Traversable/Foldable.

For example, `mapM (\x -> Just (x+1)) [1,2]` gives `Just [2,3]`.

`forM` flips the argument order. IO actions run sequentially, not in parallel.

## sequence, sequence_ {#entry-2}

```haskell
sequence :: Monad m => [m a] -> m [a]
```

Run a list of computations and collect results, or discard them.

For example, `sequence [Just 1,Just 2]` gives `Just [1,2]`.

One Nothing makes the entire Maybe result Nothing.

## =<<, >=>, <=< {#entry-3}

```haskell
(>=>) :: Monad m => (a -> m b) -> (b -> m c) -> a -> m c
```

Reverse bind's arguments or compose effectful functions left-to-right/right-to-left.

For example, `((\x -> Just (x+1)) >=> (\x -> Just (x*2))) 3` gives `Just 8`.

Ordinary function composition does not unpack an effectful intermediate result.

## join, void, forever {#entry-4}

```haskell
join :: Monad m => m (m a) -> m a; void :: Functor f => f a -> f ()
```

Remove one contextual layer, discard payloads, or repeat an action indefinitely.

For example, `join (Just (Just 3))` gives `Just 3`.

forever has no normal stopping condition; design cancellation and EOF behavior.

## when, unless {#entry-5}

```haskell
when, unless :: Applicative f => Bool -> f () -> f ()
```

Run an action conditionally. Modern base uses Applicative.

For example, `when True (Just ())` gives `Just ()`.

`unless` reverses the condition. A skipped action produces pure (), not a failure.

## replicateM, replicateM_ {#entry-6}

```haskell
replicateM :: Applicative m => Int -> m a -> m [a]
```

Perform an action a given number of times, collecting or discarding results.

For example, `replicateM 3 (Just 7)` gives `Just [7,7,7]`.

This repeats actions, unlike replicate which repeats an ordinary value.

## filterM, mapAndUnzipM, zipWithM, zipWithM_ {#entry-7}

```haskell
filterM :: Applicative m => (a -> m Bool) -> [a] -> m [a]
```

Filter with contextual predicates, map contextual pairs then unzip, or combine aligned inputs contextually.

For example, `filterM (\x -> Just (even x)) [1,2,3,4]` gives `Just [2,4]`.

zipWithM stops at the shorter list; list-monad filtering enumerates choices.

## foldM, foldM_ {#entry-8}

```haskell
foldM :: Monad m => (b -> a -> m b) -> b -> [a] -> m b
```

Reduce while allowing each step to fail or perform effects; underscore form discards the final result.

For example, `foldM (\s x -> if x < 0 then Nothing else Just (s+x)) 0 [1,2]` gives `Just 3`.

Failure semantics come from the chosen monad. This is not automatically a strict fold.

## guard, mzero, mplus, msum, MonadPlus {#entry-9}

```haskell
guard :: Alternative f => Bool -> f ()
```

Reject an alternative when a condition fails; combine alternatives with the chosen instance's semantics.

For example, `[1,2] >>= (\x -> guard (even x) >> pure x)` gives `[2]`.

Modern guard uses Alternative. For lists mplus concatenates; for Maybe it selects the first success.

## liftM, liftM2, liftM3, liftM4, liftM5, ap {#entry-10}

```haskell
liftM :: Monad m => (a -> b) -> m a -> m b; ap :: Monad m => m (a -> b) -> m a -> m b
```

Lift pure functions into monadic computations or apply a contextual function.

For example, `liftM2 (+) (Just 2) (Just 3)` gives `Just 5`.

Prefer fmap and Applicative operations when the weaker requirement is sufficient.

## Usage and best practices

The [effects guide](/language/effects) explains why these tools work across IO, Maybe, Either, and lists. IO traversal is sequential. Choose underscore forms when results are unused and bound repetition for external input.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`<=<` · `=<<` · `>=>` · `>>` · `>>=` · `Functor` · `Monad` · `MonadPlus` · `ap` · `fail` · `filterM` · `fmap` · `foldM` · `foldM_` · `forM` · `forM_` · `forever` · `guard` · `join` · `liftM` · `liftM2` · `liftM3` · `liftM4` · `liftM5` · `mapAndUnzipM` · `mapM` · `mapM_` · `mplus` · `msum` · `mzero` · `replicateM` · `replicateM_` · `return` · `sequence` · `sequence_` · `unless` · `void` · `when` · `zipWithM` · `zipWithM_`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch13.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
