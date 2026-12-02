# Effects and evaluation

Programs need to interact with the world. Reading a file, writing output, querying a database, and obtaining the current time are effects. A practical functional design gives these operations a visible place and keeps reusable calculations independent of them.

## Keep the calculation inside

```text
read input -> validate -> calculate -> display or store
```

The middle steps can take ordinary data and return ordinary data. The surrounding code owns resources, retries, and output. For example, read a CSV file once, parse its rows into values, then pass those values to a pure summary function.

In C, C++, Python, and TypeScript, this is largely a design discipline. Haskell’s `IO a` represents an action whose execution can interact with the world and produce an `a`; it is not an ordinary `a` you can extract with a pure general-purpose function. Haskell’s `main` is an IO action.

## Eager and lazy work

TypeScript array `map` evaluates its callbacks while creating the output array. Python generators and C++ views defer element work until iteration. Haskell uses non-strict semantics: an expression need not be evaluated until its value is demanded. Non-strict evaluation does not imply every computation uses constant memory.

Lazy work also has lifetimes. A C++ view can refer to a container that must remain alive. A Python generator can hold a file open while it is being consumed. A list of unevaluated Haskell computations can retain more memory than expected; a strict fold such as `foldl'` can help with numeric accumulators.

## Effects can change a refactoring

If a mapping callback logs, changing how often it runs changes observable behavior. Reusing or traversing a lazy pipeline twice may repeat work or consume an iterator. Keep transformation callbacks pure when you want algebraic reasoning about the pipeline.

## Try it

Add printing inside the transformation of a lazy pipeline. Predict when the messages appear. Then move printing to the outer caller and compare how easy the calculation is to test.

Continue with [exercises and solutions](/exercises) or the [language notes](/languages/).
