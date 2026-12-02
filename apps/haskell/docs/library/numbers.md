# Numbers and numeric classes

Numeric literals are overloaded: `3` uses `fromInteger`, while `3.5` uses `fromRational`. An annotation or surrounding code chooses the concrete type. Prefer Integer for unbounded whole-number calculations; use Int for sizes that must fit its bounded range.

## Numeric operation families

| Class / operations | Contract and use | Example |
| --- | --- | --- |
| `Num`: `+`, `-`, `*`, `negate`, `abs`, `signum`, `fromInteger` | Basic arithmetic; no division requirement. `abs minBound` cannot fit a bounded signed type. | `signum (-42 :: Integer)` is `-1`. |
| `Integral`: `quot`, `rem`, `div`, `mod`, `quotRem`, `divMod`, `toInteger` | Whole-number division. quot truncates toward zero; div rounds toward negative infinity. Zero divisors fail. | `quotRem (-7) 3` is `(-2,-1)`; `divMod (-7) 3` is `(-3,2)`. |
| `Fractional`: `/`, `recip`, `fromRational` | Fractional division and conversion; behavior at zero depends on type. | `(1/2 :: Rational)` is `1 % 2`. |
| `Floating`: `pi`, `exp`, `log`, `sqrt`, `**`, `logBase`, `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `sinh`, `cosh`, `tanh`, `asinh`, `acosh`, `atanh` | Real/complex transcendental operations, angles in radians, domain and rounding matter. | `sqrt (9 :: Double)` is `3.0`. |
| `Real`: `toRational` | Convert exactly from the represented real value, which may already be a rounded float. | `toRational (0.5 :: Double)` is `1 % 2`. |
| `RealFrac`: `properFraction`, `truncate`, `round`, `ceiling`, `floor` | Split/round fractional values to a chosen integral type. round uses ties-to-even. | `round (2.5 :: Double) :: Integer` is `2`; `floor (-2.3 :: Double)` is `-3`. |
| `RealFloat`: `floatRadix`, `floatDigits`, `floatRange`, `decodeFloat`, `encodeFloat`, `exponent`, `significand`, `scaleFloat`, `isNaN`, `isInfinite`, `isDenormalized`, `isNegativeZero`, `isIEEE`, `atan2` | Inspect and manipulate floating representation. Do not assume an arbitrary RealFloat instance is an IEEE Double. | `isNaN (0/0 :: Double)` is `True`. |
| `Enum`: `succ`, `pred`, `toEnum`, `fromEnum`, `enumFrom`, `enumFromThen`, `enumFromTo`, `enumFromThenTo` | Enumeration and ranges, not a universal serialization mapping. | `['a','c'..'g']` is `"aceg"`. |
| `Bounded`: `minBound`, `maxBound` | Smallest/largest values for a finite bounded type. Integer has no Bounded instance. | `(minBound :: Bool, maxBound :: Bool)` is `(False,True)`. |

## Other Prelude numeric functions

`even` and `odd` test parity. `gcd` gives a nonnegative greatest common divisor; `gcd 0 0` is 0. `lcm` gives a nonnegative least common multiple and is 0 if either input is 0. Fixed-width intermediates can overflow.

`fromIntegral :: (Integral a, Num b) => a -> b` converts without validating destination bounds or precision. `realToFrac :: (Real a, Fractional b) => a -> b` converts between real/fractional representations; it is not a safe rounding or validation operation.

`(^)` uses a nonnegative integral exponent, `(^^)` permits negative integral exponents for Fractional bases, and `(**)` is floating exponentiation. `2 ^ (-1 :: Int)` fails; `(2 ^^ (-1) :: Rational)` is `1 % 2`.

## Choose a rounding policy

For a finite value `x = -2.3 :: Double`, `truncate x` is `-2`, `floor x` is `-3`, `ceiling x` is `-2`, and `round x` is `-2`. Annotate the integral result type. Converting NaN/infinity to an integral value is not meaningful input handling; validate before conversion.

Floating equality is not an approximate comparison. Choose absolute/relative tolerances based on the computation and reject non-finite values when the domain requires finite ones. Keep parsing, range validation, and conversion as separate visible steps.

Sources: [Report numeric classes](https://www.haskell.org/onlinereport/haskell2010/haskellch6.html) · [Prelude specification](https://www.haskell.org/onlinereport/haskell2010/haskellch9.html) · [Ratio](./data-ratio) · [Numeric formatting](./numeric).
