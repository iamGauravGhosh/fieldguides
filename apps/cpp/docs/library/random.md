# Random engines and distributions

An engine generates pseudo-random bits; a distribution maps them to the values your program needs.

## `<random>` {#header-random}

Include `#include <random>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::mt19937` | Deterministic Mersenne Twister engine for simulation/testing, not security. |
| `std::random_device` | Entropy source; quality and whether it is nondeterministic are implementation-dependent. |
| `std::uniform_int_distribution` | Unbiased integer sampling over a closed interval [a,b]. |
| `std::uniform_real_distribution` | Real sampling conventionally on [a,b), subject to implementation rounding concerns. |
| `std::normal_distribution` | Gaussian samples parameterized by mean and positive standard deviation. |
| `std::seed_seq` | Mix a sequence of seed integers into engine initialization. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [random.cpp]
#include <cassert>
#include <random>
int main() {
    std::mt19937 engine{12345};
    std::uniform_int_distribution<int> die{1, 6};
    for (int i = 0; i < 100; ++i) {
        const int roll = die(engine);
        assert(roll >= 1 && roll <= 6);
    }
}
```

## Use it another way

```cpp [shuffle.cpp]
#include <algorithm>
#include <cassert>
#include <random>
#include <vector>
int main() {
    std::mt19937 engine{42};
    std::vector<int> values{1, 2, 3, 4};
    std::shuffle(values.begin(), values.end(), engine);
    std::ranges::sort(values);
    assert((values == std::vector<int>{1, 2, 3, 4}));
}
```

## Contracts, cost, and pitfalls

Seed once, then reuse the engine. Modulo reduction such as engine()%6 can introduce bias. A fixed engine seed is useful for tests, but distribution/shuffle sequences need not match across different standard-library implementations. Engines are mutable state; do not share unsynchronized access between threads. Use an operating-system cryptographic facility for secrets and tokens.

## See also

[algorithms](/library/algorithm) · [threading](/library/thread) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
