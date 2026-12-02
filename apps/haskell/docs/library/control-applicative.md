# Control.Applicative

Combine independent computations and choose alternatives.

**Scope:** Modern base. **Package:** `base`.

Applicative supports pure values and contextual application. Alternative adds empty/choice behavior. The chosen instance determines the meaning.

## Import and explore

```haskell
import Control.Applicative
```

This is an import fragment. In GHCi use `:browse Control.Applicative` to see your installed version. Examples below assume this import and Prelude.

## Applicative, pure, <*>, <*, *>, liftA, liftA2, liftA3 {#entry-1}

```haskell
liftA2 :: Applicative f => (a -> b -> c) -> f a -> f b -> f c
```

Combine contextual values without depending on their payloads to choose later work.

For example, `liftA2 (+) (Just 2) (Just 3)` gives `Just 5`.

`*>` and `<*` keep one result while sequencing both effects.

## Alternative, empty, <|>, some, many, optional {#entry-2}

```haskell
optional :: Alternative f => f a -> f (Maybe a)
```

Choose alternatives or repeat/optionally run a computation.

For example, `(Nothing <|> Just 3)` gives `Just 3`.

many/some can diverge when their argument succeeds without consuming progress, as with pure in a parser.

## ZipList, getZipList {#entry-3}

```haskell
getZipList :: ZipList a -> [a]
```

Give lists a pointwise Applicative interpretation.

For example, `getZipList ((+) <$> ZipList [1,2] <*> ZipList [10,20])` gives `[11,22]`.

Ordinary list Applicative instead generates every combination; ZipList stops at the shorter argument.

## Usage and best practices

Use Applicative when the structure of work is known independently of intermediate values. Choice is not exception recovery: IO's Alternative and parser alternatives have their own contracts.

## Sources and related guides

[Primary module reference](https://hackage.haskell.org/package/base/docs/Control-Applicative.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
