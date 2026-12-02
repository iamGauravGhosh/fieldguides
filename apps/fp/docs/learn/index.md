# Learn functional programming

Functional programming builds larger computations from small functions and explicit data. You can use these ideas in the language you already know. This guide assumes you can read variables, conditionals, and function calls; no Haskell experience is required.

## A path through the ideas

| Learn | Question to answer | Practice |
| --- | --- | --- |
| [Think in transformations](/learn/thinking) | What goes in, and what comes out? | Describe a data flow before coding. |
| [Pure functions](/concepts/purity) | Can I understand this call from its arguments? | Move a hidden dependency into a parameter. |
| [Immutable data](/concepts/immutability) | Can I keep the old value? | Move a point without changing the original. |
| [Higher-order functions](/concepts/higher-order) | Can behavior be an argument? | Pass a transformation to another function. |
| [Composition](/concepts/composition) | Do these inputs and outputs fit? | Double a number, then add three. |
| [Map, filter, fold](/concepts/collections) | Am I changing, selecting, or combining? | Sum the squares of even numbers. |
| [Recursion](/concepts/recursion) | What is the smaller problem? | Trace Euclid’s algorithm. |
| [Errors as values](/concepts/errors) | What happens when there is no answer? | Handle division by zero explicitly. |
| [Effects and evaluation](/concepts/effects) | When does work happen? | Keep printing outside the calculation. |

## Choose a language

[Set up your tools](/learn/setup), then read the examples in C, C++, Haskell, Python, or TypeScript. The concepts stay the same; the language mechanisms and guarantees differ. Use the [language comparison](/languages/) to see those differences.

## Learn by changing things

For each example, predict the answer, run it locally, and change one input. Try an empty collection or a missing value. Finish with the [exercises](/exercises) and the [pipeline lab](/lab).
