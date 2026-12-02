# Haskell glossary

| Term | Plain meaning | Where to learn it |
| --- | --- | --- |
| Binding | A name associated with an expression; it is not reassigned | [Syntax](../language/syntax) |
| Constructor | A way to create or recognize a data variant, e.g. `Just` | [Data types](../language/data-types) |
| Currying | Taking arguments one at a time by returning functions | [Functions](../language/functions) |
| ADT | Algebraic data type: alternatives made from fields | [Data types](../language/data-types) |
| Kind | The “shape” of a type, e.g. `Type -> Type` for `Maybe` | [Types](../language/types) |
| Type class | A collection of operations with instances for particular types | [Type classes](../language/type-classes) |
| Instance | The implementation of class operations for a type | [Type classes](../language/type-classes) |
| Polymorphism | Working for multiple types using one definition | [Types](../language/types) |
| Pure | No observable effects outside the returned result | [IO](../language/io) |
| Thunk | Deferred computation that may be evaluated when needed | [Laziness](../language/laziness) |
| WHNF | Outer form is known, while fields may still be deferred | [Laziness](../language/laziness) |
| Bottom | A computation that fails to produce a value, by error or nontermination | [Laziness](../language/laziness) |
| Functor | A context whose values can be mapped | [Effects](../language/effects) |
| Applicative | Combining independent contextual computations | [Effects](../language/effects) |
| Monad | Sequencing computations where later steps depend on earlier results | [Effects](../language/effects) |
| Traversal | Applying an effectful function to each element, combining effects | [Foldable and Traversable](../language/folds) |
| FFI | Foreign function interface, usually to C | [FFI](../language/ffi) |
| Package | A versioned distribution containing components/modules | [Packages](../ghc/packages) |
| Module | A named namespace with imports and exports | [Modules](../language/modules) |

A class is not an object-oriented class. `IO a` is a value describing an action that produces an `a`, not an already available `a`.
