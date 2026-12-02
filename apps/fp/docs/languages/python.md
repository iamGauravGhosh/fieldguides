# Functional programming in Python

Python supports functions as values, closures, comprehensions, generators, and useful standard-library tools. Write functional code in a style that remains readable to Python users.

Baseline: **Python 3.12+**. [Tool setup and run commands](/learn/setup).

## Prefer direct transformations

A generator expression inside `sum` expresses the pipeline without intermediate lists. List comprehensions are useful when you need to retain all results. `map` and `filter` return iterators in Python 3; consuming an iterator changes its remaining state.

A tuple does not allow element reassignment, but an object inside it may be mutable. A frozen dataclass blocks ordinary field assignment, not every mutation of its children.

## Make absence explicit

Check `is None` instead of truthiness when zero or an empty collection is a valid result. Use a result class or exception where a richer error contract helps. `functools.partial` supports partial application, but naming a small helper is often clearer. Python does not eliminate tail calls; use loops for deep linear traversals.

## Compare a complete program

<ExampleExplorer initial-language="python" />

Continue with [the exercises](/exercises) or [compare languages](/languages/).
