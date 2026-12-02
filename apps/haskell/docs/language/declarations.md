# Declarations, defaults, and less common standard forms

The main guides cover everyday syntax. These standard forms matter when reading older libraries or designing public APIs.

## Type and class contexts

`f :: (Eq a, Show a) => a -> String` requires both equality and display operations. The constraints precede `=>`; they do not mean the function takes runtime Eq/Show values as ordinary arguments. A class can require a superclass, e.g. `class Eq a => Ranked a where ...`.

Haskell 2010 also permits datatype contexts, but they do not generally enforce invariants as beginners expect and are deprecated in modern GHC. Prefer constraints on the functions that need them.

## Strict constructor fields

`data Pair = Pair !Int !Int` makes the two fields strict to WHNF when the constructor is evaluated. This standard field annotation differs from the GHC BangPatterns extension for arbitrary function patterns. Strictness changes behavior on undefined/diverging fields; it is a semantic choice, not merely a speed hint.

## Defaults and the monomorphism restriction

Numeric literals and methods are overloaded. `default (Integer, Double)` gives a module-level list for eligible ambiguous numeric constraints; it does not convert every number to those types. In ordinary source, the monomorphism restriction can prevent a simple overloaded binding from being generalized. Prefer explicit signatures for public values rather than relying on defaulting. GHCi has additional interactive defaulting behavior.

## Pattern bindings and signatures

`(left,right) = splitAt 2 xs` is a pattern binding, not two mutable assignments. Pattern bindings are generally lazy; a shape mismatch may surface only when a component is demanded. Type signatures can annotate expressions with `::`; scoped use of explicit type variables inside a body needs appropriate GHC extensions beyond the Report.

An n+k pattern such as `(n+1)` is an obsolete numeric-pattern form supported by Haskell 98, removed from Haskell 2010. Do not use it in Haskell 2010 examples; match a variable and use a guard instead.

## Fixity and special constructors

`infixr 5 <+>` declares right associativity and precedence for a custom operator. Value constructors starting with `:` are constructor operators. List syntax is special notation for `[]` and `(:)`; tuple constructors include `(,)`; unit `()` has one ordinary value. Operators and constructors still obey namespace and fixity rules.

## Deriving and pragmas

Standard deriving supports Eq, Ord, Enum, Bounded, Read, and Show for eligible data shapes. The derived behavior follows constructor/field structure, not domain intent. INLINE and SPECIALIZE pragmas communicate optimization opportunities to implementations; they are not correctness promises or guarantees a call will be inlined. LANGUAGE selects supported language extensions and must not hide a portability requirement.

The [Report grammar](https://www.haskell.org/onlinereport/haskell2010/haskellch10.html) is the precise syntax reference. [Declaration rules](https://www.haskell.org/onlinereport/haskell2010/haskellch4.html) define generalization, kinds, and legal contexts; this guide explains their practical role rather than reproducing the formal specification.
