# Functional programming in Haskell

Haskell combines pure expressions, immutable values, algebraic data types, and higher-order functions. It makes many of the guide’s design choices natural to express.

Baseline: **Haskell 2010**. [Tool setup and run commands](/learn/setup).

## Read the types and order

`map :: (a -> b) -> [a] -> [b]` takes a transformation and a list. Functions are curried. `sum . map square . filter even` applies the rightmost transformation first. Parentheses group function applications; ordinary application itself uses spaces.

`Maybe a` expresses absence, while `Either e a` can carry an error. Pattern matching lets you handle each case. `IO a` represents an action; keep pure transformations separate from executing actions.

## Demand is not a memory guarantee

Non-strict evaluation lets programs consume values on demand. It can also retain deferred computations. For a numeric left fold, consider `Data.List.foldl'`. Prefer total pattern matches to partial operations such as `head` on an unchecked list. The examples use `Integer` for unbounded integer calculations; `Int` has fixed bounds.

## Compare a complete program

<ExampleExplorer initial-language="haskell" />

Continue with [the exercises](/exercises) or [compare languages](/languages/).
