# Pure functions

A pure calculation depends on its explicit inputs and does not change anything observable outside the call. For valid inputs, substituting its result for a call preserves the meaning of the surrounding calculation. This property is called **referential transparency**.

## Make dependencies visible

```ts
// Fragment: the caller supplies the rate in basis points.
function taxCents(priceCents: number, rateBasisPoints: number): number {
  return Math.round(priceCents * rateBasisPoints / 10_000);
}

const tax = taxCents(2_000, 500); // 100
```

The contract here assumes nonnegative, small integer amounts and an explicit rounding policy. Reading a mutable global rate, calling the clock, or generating randomness inside the calculation would introduce hidden dependencies. Pass those values in when you need reproducible behavior.

## A pure core can have an effectful caller

Printing the answer is an effect. A function that computes the answer can remain pure even when its caller prints it. All five complete examples in [the explorer](/examples/) keep this distinction visible.

Local variables do not automatically make a function impure. C’s pipeline uses a local accumulator that never escapes. Mutating the caller’s array or incrementing a global counter would be a different contract.

## Purity has limits

Types such as `int -> int` or `(n: number) => number` do not, by themselves, guarantee purity in C, C++, Python, or TypeScript. `const` also does not promise purity. Haskell separates ordinary pure expressions from actions such as `IO`, but pure code can still diverge or use partial operations.

A pure function can be wrong or too slow. Test its domain, edge cases, and arithmetic limits. For caching, purity helps, but cache size and key equality still matter.

## Try it

Refactor `nextId()` so that it accepts the previous ID and returns the next ID, leaving storage to the caller. Which part still needs an effect? Compare your answer with [the effects guide](/concepts/effects).
