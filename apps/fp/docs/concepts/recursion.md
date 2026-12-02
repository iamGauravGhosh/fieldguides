# Recursion

A recursive function solves a problem by calling itself on a smaller one. You need a base case, a step that moves toward it, and a clear input domain.

## The same idea in five languages

Each tab is a complete program. See [setup](/learn/setup) for commands.

::: code-group

```c [C]
#include <stdio.h>

/* Inputs must be nonnegative; both zero returns zero. */
static int gcd(int a, int b) {
    return b == 0 ? a : gcd(b, a % b);
}
int main(void) {
    printf("%d\n", gcd(48, 18));
    return 0;
}
```

```cpp [C++]
#include <iostream>

// Inputs must be nonnegative; both zero returns zero.
int gcd(int a, int b) {
    return b == 0 ? a : gcd(b, a % b);
}
int main() {
    std::cout << gcd(48, 18) << '\n';
}
```

```haskell [Haskell]
module Main where

-- Nonnegative inputs; both zero returns zero.
greatestCommonDivisor :: Integer -> Integer -> Integer
greatestCommonDivisor a 0 = a
greatestCommonDivisor a b = greatestCommonDivisor b (a `mod` b)

main :: IO ()
main = print (greatestCommonDivisor 48 18)
```

```python [Python]
# Inputs must be nonnegative; both zero returns zero.
def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)

print(gcd(48, 18))
```

```ts [TypeScript]
// Inputs must be nonnegative safe integers; both zero returns zero.
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

console.log(gcd(48, 18));
```

:::

Expected output:

```text
6
```

## Trace Euclid’s algorithm

For nonnegative integers, the greatest common divisor of `a` and `b` equals the greatest common divisor of `b` and `a % b` when `b` is nonzero.

```text
(48, 18) -> (18, 12) -> (12, 6) -> (6, 0) -> 6
```

The second argument decreases until it becomes zero. This implementation returns zero for `(0, 0)` by convention. The examples require nonnegative inputs; TypeScript additionally requires safe integers. They do not silently validate that contract.

## Recursion is a tool

Trees and nested syntax often match recursive definitions well. A linear traversal can be clearer as a fold or a loop. A tail-recursive call is the last operation in a function, but that does not guarantee constant stack use in every language or compiler.

Python does not eliminate tail calls. Do not rely on portable tail-call optimization in C, C++, or JavaScript runtimes. For an unbounded linear traversal, choose a loop or an appropriate library operation.

## Try it

Trace `(18, 48)`, `(7, 0)`, and `(0, 7)`. Then rewrite the algorithm using a loop. Which variables correspond to the two arguments of the recursive call?
