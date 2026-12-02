# Data.Monoid

Combine values associatively with an identity element.

**Scope:** Modern base. **Package:** `base`.

Monoid extends Semigroup with mempty. Modern Prelude exports the classes; this module adds common wrappers which select different combination meanings.

## Import and explore

```haskell
import Data.Monoid
```

This is an import fragment. In GHCi use `:browse Data.Monoid` to see your installed version. Examples below assume this import and Prelude.

## Monoid, mempty, mappend, mconcat, Semigroup, <> {#entry-1}

```haskell
mconcat :: Monoid a => [a] -> a
```

Combine a list of values using the monoid identity and associative operation.

For example, `mconcat ["one","two"]` gives `"onetwo"`.

Associativity and identity laws are the instance author's responsibility. mappend is the older spelling of <> for Monoids.

## Sum, Product, Any, All, First, Last, Dual, Endo {#entry-2}

```haskell
getSum :: Sum a -> a
```

Use wrappers to choose addition, multiplication, boolean combination, first/last optional value, reversed order, or function composition.

For example, `getSum (mconcat [Sum 2,Sum 3])` gives `5`.

Data.Monoid.First wraps Maybe; Data.Semigroup.First has different behavior/type. Qualify imports when using both.

## Usage and best practices

Sum has identity 0; Product 1; All True; Any False. Pick an interpretation explicitly rather than inventing an ambiguous numeric Monoid instance. Newtype wrappers preserve the underlying value while selecting a lawful operation.

## Sources and related guides

[Primary module reference](https://hackage.haskell.org/package/base/docs/Data-Monoid.html) · [Read type signatures](/learn/reading-types) · [Library index](/library/) · [Coverage and versions](/about)
