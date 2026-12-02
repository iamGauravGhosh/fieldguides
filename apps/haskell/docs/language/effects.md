# Functor, Applicative, and Monad

Start with a concrete context: an optional value. `Just 3` contains a value; `Nothing` has none. You can transform or combine values without manually matching every intermediate constructor.

## Functor: change the value inside

```text [GHCi transcript]
ghci> fmap (+ 1) (Just 3)
Just 4
ghci> fmap (+ 1) Nothing
Nothing
ghci> fmap length ["a", "abcd"]
[1,4]
```

`fmap :: Functor f => (a -> b) -> f a -> f b`. For lists it maps each element. For `Either e` it changes only `Right`. For IO it transforms the eventual result. `<$>` is infix `fmap`.

## Applicative: combine independent inputs

```text [GHCi transcript]
ghci> (,) <$> Just "Ada" <*> Just 36
Just ("Ada",36)
ghci> (,) <$> Just "Ada" <*> Nothing
Nothing
ghci> (+) <$> [1,2] <*> [10,20]
[11,21,12,22]
```

`pure` supplies a value in the context. `<*>` applies a contextual function to a contextual value. List Applicative takes all combinations; it does not zip. `ZipList` gives a different interpretation.

## Monad: let the next computation depend on a result

```haskell
halfEven :: Int -> Maybe Int
halfEven n = if even n then Just (n `div` 2) else Nothing

quarterEven :: Int -> Maybe Int
quarterEven n = do
  half <- halfEven n
  halfEven half
```

These declarations give `quarterEven 12 == Just 3` and `quarterEven 10 == Nothing`. The second step needs the first step's value. `(>>=) :: Monad m => m a -> (a -> m b) -> m b` captures this dependency.

Use the simplest form that expresses the dependency clearly. `fmap` for one transformation, Applicative for independent combinations, `do` for dependent steps. Avoid treating “monad” as a synonym for mutable state or IO.
