# Types, inference, and polymorphism

A type rules out nonsensical combinations before a program runs. GHC infers most local types, but an explicit signature tells both people and the compiler your intended interface.

## Everyday types

| Type | Values | Important limit |
| --- | --- | --- |
| `Bool` | `False`, `True` | Used for conditions; integers are not booleans. |
| `Char` | A Unicode code point | A visible character may need multiple code points. |
| `String` | `[Char]` | Linked list, not a compact UTF-8 byte buffer. |
| `Int` | Machine-sized signed integers | Bounded; overflow is possible. |
| `Integer` | Arbitrary precision integers | Still limited by available memory and time. |
| `Float`, `Double` | Floating-point approximations | Rounding, infinities, and NaN need care. |
| `Rational` | Exact ratios of `Integer` | Denominators and numerators can grow large. |
| `[a]`, `(a,b)` | Homogeneous list, fixed tuple | Tuple components can have different types. |

```text [GHCi transcript]
ghci> :type ('x', True)
('x', True) :: (Char, Bool)
ghci> (10 ^ 30 :: Integer) + 1
1000000000000000000000000000001
```

## Type variables and constraints

`identity :: a -> a` promises the same implementation for every type. `twice :: Num a => a -> a` may use numeric operations. Constraints restrict the instances a caller can choose; they are not runtime casts. `Integral` covers integral arithmetic, `Fractional` division, `Floating` transcendental operations.

Kinds describe type constructors: `Int` has kind `Type`; `Maybe` has kind `Type -> Type`; `Either` takes two types. GHCi historically displays `*` for `Type`. Try `:kind Maybe`.

## Generalization has limits

The monomorphism restriction can constrain an overloaded binding without arguments. Give it a signature, or write an explicit parameter if you intend a polymorphic function. Local inference is not an excuse to omit public signatures.

Convert deliberately: `fromIntegral` converts an integral value into a chosen numeric type; `realToFrac` converts real values to fractional ones; `round`, `floor`, `ceiling`, and `truncate` choose different rounding rules. Conversions can lose precision or overflow a bounded destination.
