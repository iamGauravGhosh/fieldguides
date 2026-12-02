# Functional ideas in your language

All five languages can express these examples. They offer different tools and guarantees, so translate the intent instead of mechanically copying syntax.

| Language | Functions as values | Updates | Expected failure | Watch for |
| --- | --- | --- | --- | --- |
| [C](/languages/c) | Function pointers | Small structs by value | Tagged/status struct | Aliasing, lifetimes, overflow |
| [C++](/languages/cpp) | Lambdas and callables | Value semantics | `std::optional` | Dangling captures and views |
| [Haskell](/languages/haskell) | Curried functions | Immutable values | `Maybe`, `Either` | Partial functions, retained thunks |
| [Python](/languages/python) | Functions and closures | Tuples, frozen records | `None`, explicit result types | Shared nested objects, consumed iterators |
| [TypeScript](/languages/typescript) | Functions and closures | `readonly` and copying | Discriminated unions | Shallow types, JS numeric limits |

## Pick the idiom that fits

In C, a clear read-only loop can implement a pure transformation. In Python, a generator expression can be clearer than nested calls to `map` and `filter`. In C++, views avoid some intermediate allocations but require attention to ownership. Haskell makes function composition concise, while TypeScript’s array methods fit naturally into application code.

The guide uses C99, C++20, Haskell 2010, Python 3.12+, and TypeScript 5.9+ with ES2020. These are teaching baselines, not claims about the latest releases. See [setup](/learn/setup) for local commands and [coverage](/about) for limits.
