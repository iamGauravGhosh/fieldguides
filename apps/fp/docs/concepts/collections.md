# Map, filter, and fold

Map transforms each element. Filter selects elements. Fold combines a collection with a starting value and an accumulation function. Together they describe many everyday data transformations.

## The same idea in five languages

Each tab is a complete program. See [setup](/learn/setup) for commands.

::: code-group

```c [C]
#include <stddef.h>
#include <stdio.h>

/* A fused pipeline; input is read-only through this pointer. */
static int sum_even_squares(const int *values, size_t count) {
    int total = 0;
    for (size_t i = 0; i < count; ++i) {
        if (values[i] % 2 == 0) total += values[i] * values[i];
    }
    return total;
}

int main(void) {
    const int values[] = {1, 2, 3, 4, 5, 6};
    printf("%d\n", sum_even_squares(values, 6));
    return 0;
}
```

```cpp [C++]
#include <iostream>
#include <numeric>
#include <ranges>
#include <vector>

int main() {
    const std::vector<int> values{1, 2, 3, 4, 5, 6};
    auto squares = values
        | std::views::filter([](int n) { return n % 2 == 0; })
        | std::views::transform([](int n) { return n * n; });
    std::cout << std::accumulate(squares.begin(), squares.end(), 0) << '\n';
}
```

```haskell [Haskell]
module Main where

sumEvenSquares :: [Integer] -> Integer
sumEvenSquares = sum . map (\n -> n * n) . filter even

main :: IO ()
main = print (sumEvenSquares [1, 2, 3, 4, 5, 6])
```

```python [Python]
def sum_even_squares(values):
    return sum(n * n for n in values if n % 2 == 0)

print(sum_even_squares((1, 2, 3, 4, 5, 6)))
```

```ts [TypeScript]
function sumEvenSquares(values: readonly number[]): number {
  return values
    .filter(n => n % 2 === 0)
    .map(n => n * n)
    .reduce((total, n) => total + n, 0);
}

console.log(sumEvenSquares([1, 2, 3, 4, 5, 6]));
```

:::

Expected output:

```text
56
```

## Follow the data

| Stage | Value |
| --- | --- |
| Input | `[1, 2, 3, 4, 5, 6]` |
| Filter even | `[2, 4, 6]` |
| Map square | `[4, 16, 36]` |
| Fold with addition, starting at 0 | `56` |

## Empty input is a real case

The total of an empty collection is zero because the fold starts with zero. A maximum needs a different design: there is no largest element of an empty collection. Return an optional result, or require a nonempty input and validate that requirement.

## The implementations do different work

C fuses the operations in one loop. C++ views describe a lazy traversal. Haskell lists support demand-driven evaluation. Python uses a generator. TypeScript’s `filter` and `map` create intermediate arrays. The logical stages match, but allocations and evaluation order need not.

The input is read-only at the interface in these examples. A callback with side effects would make reordering or fusing stages more delicate. Floating-point addition is not associative, so changing a reduction order can change an approximate result.

## Try it

Predict the result for `[-2, -1, 0, 3]`, then check it in the [pipeline lab](/lab). Turn off filtering and explain the new total. For large datasets, measure traversal and allocation costs rather than assuming a shorter expression is faster.
