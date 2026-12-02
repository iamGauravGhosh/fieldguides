# Errors as values

An operation may have no useful answer. Representing that possibility in its return value makes the caller decide what to do next. This example treats a zero denominator as an expected failure.

## The same idea in five languages

Each tab is a complete program. See [setup](/learn/setup) for commands.

::: code-group

```c [C]
#include <stdbool.h>
#include <stdio.h>

typedef struct { bool ok; double value; } Result;
static Result divide(double a, double b) {
    if (b == 0.0) return (Result){false, 0.0};
    return (Result){true, a / b};
}
static void display(Result result) {
    if (result.ok) printf("%g\n", result.value);
    else puts("no result");
}
int main(void) {
    display(divide(10.0, 2.0));
    display(divide(10.0, 0.0));
    return 0;
}
```

```cpp [C++]
#include <iostream>
#include <optional>

std::optional<double> divide(double a, double b) {
    if (b == 0.0) return std::nullopt;
    return a / b;
}
void display(std::optional<double> result) {
    if (result) std::cout << *result << '\n';
    else std::cout << "no result\n";
}
int main() {
    display(divide(10.0, 2.0));
    display(divide(10.0, 0.0));
}
```

```haskell [Haskell]
module Main where

divide :: Double -> Double -> Maybe Double
divide _ 0 = Nothing
divide a b = Just (a / b)

display :: Maybe Double -> IO ()
display Nothing = putStrLn "no result"
display (Just value) = print value

main :: IO ()
main = do
    display (divide 10 2)
    display (divide 10 0)
```

```python [Python]
def divide(a, b):
    return None if b == 0 else a / b

def display(result):
    if result is None:
        print("no result")
    else:
        print(f"{result:g}")

display(divide(10.0, 2.0))
display(divide(10.0, 0.0))
```

```ts [TypeScript]
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

function divide(a: number, b: number): Result<number> {
  return b === 0 ? { ok: false, error: "no result" }
                 : { ok: true, value: a / b };
}
function display(result: Result<number>): void {
  console.log(result.ok ? result.value : result.error);
}
display(divide(10, 2));
display(divide(10, 0));
```

:::

Expected output:

```text
5
no result
```

Haskell prints the successful `Double` as `5.0`; the numeric answer is the same.

## Handle both branches

The C status struct, C++ `optional`, Haskell `Maybe`, Python `None`, and TypeScript tagged union make absence visible in different ways. They are not identical abstractions: some carry only absence, while the TypeScript result also carries an error string.

Do not test a Python quotient with `if result`: zero is a valid answer. Test `result is None`. Do not dereference a C++ optional or use a C payload without checking its status.

## Define the domain

These examples accept finite numbers and reject a zero denominator, including negative zero. They do not implement a complete numeric validation policy. If external input may contain NaN or infinity, validate that boundary too. A nonzero denominator alone does not ensure a finite quotient.

## Combine operations deliberately

Mapping a normal function over an optional value preserves the empty case. If the next function can also fail, use a flattening operation, often called `bind`, `andThen`, or `flatMap`, or write an explicit branch. Avoid inventing a default such as zero unless zero is the domain’s intended fallback.

Haskell’s `Maybe` is an example of a functor and a monad. Those names describe interfaces and laws for combining computations; this guide introduces their purpose rather than attempting a full treatment of category theory.

## Try it

Add an error reason for invalid numeric input and distinguish it from division by zero. What representation in your chosen language can carry both a success value and a useful explanation?
