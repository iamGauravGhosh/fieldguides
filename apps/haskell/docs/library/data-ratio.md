# Data.Ratio

Exact rational arithmetic using normalized ratios.

**Scope:** Haskell 2010. **Package:** `base`.

`Ratio a` represents a ratio of integral values. `Rational` is `Ratio Integer`. Normalization reduces by the greatest common divisor and keeps the denominator positive.

## Import and explore

```haskell
import Data.Ratio
```

This is an import fragment. In GHCi use `:browse Data.Ratio` to see your installed version. Examples below assume this import and Prelude.

## Ratio, Rational, %, numerator, denominator {#entry-1}

```haskell
(%) :: Integral a => a -> a -> Ratio a; numerator, denominator :: Integral a => Ratio a -> a
```

Construct a normalized ratio and inspect its components.

For example, `(1 % 3 + 1 % 6) :: Rational` gives `1 % 2`.

A zero denominator is invalid and throws. Integer-backed ratios avoid fixed-width overflow but can grow costly.

## approxRational {#entry-2}

```haskell
approxRational :: RealFrac a => a -> a -> Rational
```

Choose a simple Rational within the supplied tolerance around a value.

For example, `approxRational (0.333 :: Double) 0.001` gives `1 % 3`.

Choose a nonnegative tolerance suitable for the application. Exact conversion from a binary float can produce a large denominator.

## Usage and best practices

Prefer Rational for exact small fractions; use integer minor units or a deliberate decimal model for money. Parsing decimals through Double first may already lose the decimal value you wanted to preserve.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`%` · `Ratio` · `Rational` · `approxRational` · `denominator` · `numerator`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch22.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
