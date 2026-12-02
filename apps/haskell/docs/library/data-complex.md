# Data.Complex

Complex numbers with rectangular and polar operations.

**Scope:** Haskell 2010. **Package:** `base`.

`Complex a` stores real and imaginary components, constructed with `:+`. Use a floating component type for magnitude and transcendental functions.

## Import and explore

```haskell
import Data.Complex
```

This is an import fragment. In GHCi use `:browse Data.Complex` to see your installed version. Examples below assume this import and Prelude.

## Complex, :+, realPart, imagPart {#entry-1}

```haskell
realPart, imagPart :: Complex a -> a
```

Construct a complex value or select a component.

For example, `realPart (3 :+ 4 :: Complex Double)` gives `3.0`.

Parenthesize negative components when needed. Components obey the chosen numeric type's limits.

## mkPolar, cis, polar, magnitude, phase, conjugate {#entry-2}

```haskell
magnitude :: RealFloat a => Complex a -> a; conjugate :: Num a => Complex a -> Complex a
```

Convert between rectangular/polar forms, compute size/angle, or negate the imaginary component.

For example, `magnitude (3 :+ 4 :: Complex Double)` gives `5.0`.

Angles are in radians. Floating rounding and branch choices affect transcendental operations.

## Usage and best practices

`conjugate (3 :+ 4)` is `3 :+ (-4)`. `cis angle` is a unit complex value. Avoid exact equality for results that accumulate floating rounding; compare within a justified tolerance.


## Report export inventory {#report-exports}

These names are the explicit exports in the Haskell 2010 Report. Reexported modules contribute further names. Modern GHC can add, generalize, relocate, or deprecate operations; this inventory is historical scope, not a guarantee that every name is available from the same module today. Operation-family sections above explain the practical contracts; exact per-name historical signatures are in the linked primary reference.

`:+` · `Complex` · `cis` · `conjugate` · `imagPart` · `magnitude` · `mkPolar` · `phase` · `polar` · `realPart`

## Sources and related guides

[Primary module reference](https://www.haskell.org/onlinereport/haskell2010/haskellch17.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
