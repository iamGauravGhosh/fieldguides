# Functional programming in C++

C++20 provides lambdas, templates, ranges, and ordinary value semantics. Use them to describe transformations while keeping resource ownership clear.

Baseline: **C++20**. [Tool setup and run commands](/learn/setup).

## Prefer values with clear lifetimes

Capture values in a returned lambda when it needs to own them. A reference capture can outlive its object. A range view often refers to another object: keep that object alive for as long as you use the view.

`const` prevents particular writes; it does not turn every reachable object into immutable data. A callable’s type also does not prove that it has no effects.

## Choose your reduction

The collection example uses `std::accumulate` with a zero initial value. A change to parallel or reordered reduction can affect floating-point results. Use `std::optional<T>` for absence; `std::expected` is a C++23 option when an error payload is useful, outside this guide’s C++20 baseline.

## Compare a complete program

<ExampleExplorer initial-language="cpp" />

Continue with [the exercises](/exercises) or [compare languages](/languages/).
