# Type classes, instances, and deriving

A type class describes operations supported by types. It does not define a runtime object hierarchy.

```haskell
data Direction = North | East | South | West
  deriving (Eq, Ord, Enum, Bounded, Read, Show)

class Described a where
  describe :: a -> String

instance Described Direction where
  describe North = "up"
  describe East = "right"
  describe South = "down"
  describe West = "left"
```

These declarations give `describe East == "right"` and `North < East`. The derived order follows constructor declaration order; change that order and sorting changes.

## Standard class families

| Family | Classes | Purpose |
| --- | --- | --- |
| Equality and order | `Eq`, `Ord` | Compare values. |
| Enumeration and bounds | `Enum`, `Bounded` | Successors, ranges, minimum/maximum values. |
| Display and parsing | `Show`, `Read` | Haskell-style representations. |
| Numbers | `Num`, `Real`, `Integral`, `Fractional`, `Floating`, `RealFrac`, `RealFloat` | Numeric operations with different requirements. |
| Computations | `Functor`, `Applicative`, `Monad`, `MonadFail` | Map and combine contextual work. |
| Collections | `Foldable`, `Traversable` | Reduce or traverse a structure. |
| Combination | `Semigroup`, `Monoid` | Associative combination, optionally with an identity. |

The last three families reflect modern `base`; the Report's hierarchy differs. A superclass must have an instance too: modern `Monad` requires `Applicative`, which requires `Functor`.

## Laws matter

For a lawful `Eq`, equality should behave consistently; `Ord` should agree with it. Functor mapping must preserve identity and composition. Monoid combination must be associative and respect its identity. The compiler checks types, not these laws. Test representative values and use property tests for reusable instances.

Haskell 2010 permits a restricted instance-head form; flexible and multi-parameter instances need GHC extensions. Avoid orphan instances (where you own neither the class nor the type); wrap the type in a `newtype` when you need an alternative interpretation.
