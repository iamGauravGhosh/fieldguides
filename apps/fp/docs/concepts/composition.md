# Function composition

Composition connects the output of one function to the input of another. Here we first double five to get ten, then add three to get thirteen.

## The same idea in five languages

Each tab is a complete program. See [setup](/learn/setup) for commands.

::: code-group

```c [C]
#include <stdio.h>

typedef int (*IntFn)(int);
static int twice(int n) { return n * 2; }
static int add_three(int n) { return n + 3; }
static int then(IntFn first, IntFn second, int value) {
    return second(first(value));
}

int main(void) {
    printf("%d\n", then(twice, add_three, 5));
    return 0;
}
```

```cpp [C++]
#include <iostream>

template<class F, class G>
auto then(F first, G second) {
    return [first, second](auto value) { return second(first(value)); };
}

int main() {
    const auto calculate = then([](int n) { return n * 2; },
                                [](int n) { return n + 3; });
    std::cout << calculate(5) << '\n';
}
```

```haskell [Haskell]
module Main where

twice :: Integer -> Integer
twice n = n * 2

addThree :: Integer -> Integer
addThree n = n + 3

calculate :: Integer -> Integer
calculate = addThree . twice

main :: IO ()
main = print (calculate 5)
```

```python [Python]
def then(first, second):
    return lambda value: second(first(value))

calculate = then(lambda n: n * 2, lambda n: n + 3)
print(calculate(5))
```

```ts [TypeScript]
function then<A, B, C>(first: (a: A) => B, second: (b: B) => C) {
  return (value: A): C => second(first(value));
}

const calculate = then((n: number) => n * 2, (n: number) => n + 3);
console.log(calculate(5));
```

:::

Expected output:

```text
13
```

## Order is part of the contract

The helpers named `then(first, second)` run left to right. Haskell’s `g . f` runs `f` first, then `g`. Reversing the two operations gives `16`, so the order is observable even when both functions are pure.

## Types connect the steps

If `f` produces a value of type B, the next function must accept B. TypeScript’s generic helper expresses this explicitly. C uses one fixed function-pointer signature. C++ deduces callable types; Python checks compatibility when the functions run.

Composition is associative when the functions and their domains fit: regrouping three composed functions does not change their order. An identity function, which returns its argument, leaves a composition unchanged. These laws help reason about refactoring; floating-point calculations and partial functions still deserve care.

## Try it

Insert a function that converts the number to a string. Which later steps would need to change? Keep readable intermediate names when the pipeline becomes hard to understand.
