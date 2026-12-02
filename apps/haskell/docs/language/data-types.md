# Data types, records, aliases, and newtype

Use a data type to describe the valid shapes of a problem. `data` defines alternatives; constructor fields hold values.

```haskell
data Shape = Circle Double | Rectangle Double Double
  deriving (Eq, Show)

area :: Shape -> Double
area (Circle radius) = pi * radius * radius
area (Rectangle width height) = width * height

data Person = Person { personName :: String, personAge :: Int }
  deriving (Eq, Show)
```

These declarations give `area (Rectangle 3 4) == 12.0`. `Circle` and `Rectangle` are constructors, not subclasses. This type still permits negative lengths; use smart constructors returning `Maybe Shape` to enforce positive sizes and hide raw constructors in a module.

## Record construction and update

`Person { personName = "Ada", personAge = 36 }` constructs a value. `personAge p` selects a field. `p { personAge = 37 }` creates an updated value; it does not mutate `p`. A selector or update on a constructor lacking that field can fail. Prefer separate types or exhaustive patterns to partial fields.

## Three declarations with different meanings

| Declaration | Meaning | When to choose it |
| --- | --- | --- |
| `type Name = String` | A synonym; interchangeable with `String` | Make a long type easier to read. |
| `newtype UserId = UserId Int` | A distinct type with one constructor and one field | Prevent mixing identifiers while keeping a lightweight representation. |
| `data Result a = Missing | Found a` | A new algebraic type with alternatives | Represent states and payloads. |

`newtype` and a one-field `data` differ in strictness semantics; do not assume they behave identically with undefined values. `newtype` cannot have several fields or alternatives.

Derive standard instances when their structural behavior is the intended meaning. Derived `Ord` orders constructors by declaration order; derived `Show` is for developer-facing representation. See [type classes](./type-classes).
