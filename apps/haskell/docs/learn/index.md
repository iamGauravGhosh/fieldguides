# Learn Haskell, one idea at a time

Haskell programs describe values and transformations. You can test small expressions immediately, then assemble them into programs. You do not need to understand monads before writing your first function.

## Follow this path

| Step | Read | What you will learn |
| --- | --- | --- |
| Get a result | [Your first program](./first-program) | Install GHC, use GHCi, and run a source file. |
| Read the notation | [Reading types](./reading-types), [syntax](../language/syntax) | Understand `::`, `->`, `=>`, indentation, and application. |
| Transform values | [Functions](../language/functions), [decisions](../language/pattern-matching) | Write reusable functions without mutable variables. |
| Work with collections | [Lists](../language/lists), [Data.List](../library/data-list) | Map, filter, fold, search, and process empty input safely. |
| Describe a problem | [Data types](../language/data-types), [Maybe and Either](../language/errors) | Make missing values and failures explicit. |
| Understand evaluation | [Laziness](../language/laziness) | Predict what is evaluated and why a program might retain memory. |
| Interact with the world | [IO](../language/io), [files](../recipes/file-summary) | Sequence effects and close resources reliably. |
| Combine effects | [Functor, Applicative, Monad](../language/effects) | Reuse the same ideas for optional values, errors, lists, and IO. |
| Grow a project | [Multiple modules](./multiple-modules), [Cabal](../ghc/cabal) | Organize, check, and test real programs. |

For each example, predict its output, try it, and change one input. Try an empty list, a negative number, and invalid text. The [glossary](./glossary) explains unfamiliar words.

## How to use examples

A fence labeled `GHCi transcript` is a transcript: enter the text after `ghci>`; the next line is the result. A `haskell` fence with a filename is a complete source file unless the text explicitly calls it a fragment. Other `haskell` fences are declarations or expressions discussed in that section. Do not paste transcript prompts into a `.hs` file.

The starting language is **Haskell 2010**. Modern library signatures follow GHC's `base`; differences from the Report are stated. GHC-only features are labeled. The [coverage page](../about) defines the boundaries.

Next: [write your first program](./first-program).
