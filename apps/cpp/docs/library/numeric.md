# Numeric algorithms and constants

Numeric algorithms combine sequences, compute scans, or perform common integer operations.

## `<numeric>` {#header-numeric}

Include `#include <numeric>` directly when using its declarations. Introduced in C++98.

## `<numbers>` {#header-numbers}

Include `#include <numbers>` directly when using its declarations. Introduced in C++20.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::accumulate` | Left-to-right accumulation from an initial value; accumulator type comes from that value. |
| `std::reduce` | Reduction permitting reassociation; floating-point results may differ from accumulate. |
| `std::inner_product` | Combine paired sequences and accumulate products; second range must be long enough. |
| `std::iota` | Fill an existing range with increasing values. |
| `std::gcd` | Greatest common divisor of integer magnitudes; representability requirements apply. |
| `std::lcm` | Least common multiple; result must fit its result type. |
| `std::midpoint` | Midpoint with overflow avoidance; pointer form requires one array. |
| `std::inclusive_scan` | Output running inclusive totals; exclusive_scan omits the current input. |
| `std::numbers::pi_v` | Typed mathematical constant; related constants include e_v and sqrt2_v. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [numeric.cpp]
#include <cassert>
#include <numeric>
#include <vector>
int main() {
    std::vector<int> values(4);
    std::iota(values.begin(), values.end(), 1);
    assert(std::accumulate(values.begin(), values.end(), 0LL) == 10);
    assert(std::gcd(12, 18) == 6 && std::lcm(4, 6) == 12);
}
```

## Use it another way

```cpp [scan.cpp]
#include <cassert>
#include <numbers>
#include <numeric>
#include <vector>
int main() {
    const std::vector<int> values{1, 2, 3};
    std::vector<int> totals(values.size());
    std::inclusive_scan(values.begin(), values.end(), totals.begin());
    assert(totals.back() == 6);
    const double circumference = 2 * std::numbers::pi * 1.0;
    assert(circumference > 6.28 && circumference < 6.29);
}
```

## Contracts, cost, and pitfalls

`accumulate(..., 0)` uses int even when elements are double; choose 0.0 or an appropriate wider initial value. Ordinary integer overflow rules still apply. Reduction may regroup operations, so use an associative operation and suitable identity when relying on mathematical equivalence. These algorithms do not grow output ranges. The numbers constants are C++20; use the `_v<T>` forms for deliberate precision.

## See also

[math](/library/cmath) · [algorithms](/library/algorithm) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
