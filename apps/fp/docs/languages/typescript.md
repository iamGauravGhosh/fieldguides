# Functional programming in TypeScript

TypeScript adds static contracts to JavaScript functions, arrays, and objects. Generic helpers and discriminated unions make transformations and expected failures explicit.

Baseline: **TypeScript 5.9+ / ES2020**. [Tool setup and run commands](/learn/setup).

## Read-only is a type-level promise

`readonly number[]` prevents writes through that reference during type checking. `Readonly<T>` is shallow. Neither freezes objects at runtime, and another mutable alias can still change a value. Object spread copies the outer object; nested objects stay shared.

Generic composition connects the output type of one step to the input type of the next. A tagged union lets the caller narrow a result before using its payload. Static types still require runtime validation for external JSON or user input.

## Remember the runtime

Array `map` and `filter` allocate arrays. `reduce` needs an initial value to handle an empty array safely. JavaScript numbers are floating-point; use safe-integer bounds for exact integer work or choose `bigint` consistently. Do not depend on portable tail-call optimization. The guide uses explicit helpers instead of assuming a pipeline operator.

## Compare a complete program

<ExampleExplorer initial-language="typescript" />

Continue with [the exercises](/exercises) or [compare languages](/languages/).
