# Read types and function documentation

A type explains what a value can be used for. Read it before guessing from a function's name.

## The four pieces you will see most

| Notation | Read it as | Example |
| --- | --- | --- |
| `value :: Type` | “value has type Type” | `True :: Bool` |
| `a -> b` | A function taking an `a` and returning a `b` | `not :: Bool -> Bool` |
| `[a]` | A list whose elements all have type `a` | `[True, False] :: [Bool]` |
| `Constraint a => ...` | These operations must be available for `a` | `sort :: Ord a => [a] -> [a]` |

Lowercase names such as `a` are type variables, not specific runtime values. In `map :: (a -> b) -> [a] -> [b]`, the caller chooses the input and output types. `map` cannot invent an arbitrary value of type `a`.

```text [GHCi transcript]
ghci> map length ["cat", "haskell"]
[3,7]
ghci> map not [True, False]
[False,True]
```

The first call uses `a = String`, `b = Int`; the second uses `a = Bool`, `b = Bool`.

## Arrows associate to the right

`Int -> Int -> Int` means `Int -> (Int -> Int)`. A function can receive one argument and return another function. Application associates to the left: `f x y` means `(f x) y`. Parentheses in `(a -> b) -> [a] -> [b]` matter: the first input is itself a function.

## A type is not the whole contract

`head :: [a] -> a` does not reveal that an empty list causes an exception. `length` needs a finite list. `read` can fail. `Int` is bounded; `Integer` grows as needed. Look for the guide's failure cases and input requirements, not only its signature.

## Modern GHC versus the Report

GHC's Prelude generalizes operations such as `length` and `sum` to `Foldable`, and includes the `Applicative` superclass of `Monad`. The Report often gives list-only types. An expression type in GHCi can be more general than the teaching specialization shown in a guide. Use `:info`, `:type`, and [package documentation](../ghc/packages) for the installed compiler.

Best practice: write signatures for exported functions. Give numeric examples explicit types when defaulting would obscure the intended behavior.
