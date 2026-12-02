# Functional programming in C

C99 offers functions, function pointers, and value types. You can build a functional core without needing closures or a specialized library.

Baseline: **C99**. [Tool setup and run commands](/learn/setup).

## Use an explicit interface

Pass read-only arrays with a `const` pointer and a length. Return a value or a status struct instead of using global state. `const int *` prevents writes through that pointer; it does not prevent another alias from changing the array.

A struct passed by value copies its fields. Pointer fields still alias the same objects. A callback plus an explicit context pointer can represent an environment; document who owns that context and how long it lives.

## Keep costs and domains visible

There is no standard map/filter collection API in C99. A loop is often the clearest implementation. Keep local accumulation local. State arithmetic bounds: signed integer overflow is undefined behavior. Avoid deep recursion when stack use is uncertain.

## Compare a complete program

<ExampleExplorer initial-language="c" />

Continue with [the exercises](/exercises) or [compare languages](/languages/).
