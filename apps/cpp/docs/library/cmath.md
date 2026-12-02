# Mathematics, complex values, and valarray

Standard numeric tools cover elementary math, complex arithmetic, and array-oriented numeric expressions.

## `<cmath>` {#header-cmath}

Include `#include <cmath>` directly when using its declarations. Introduced in C++98.

## `<complex>` {#header-complex}

Include `#include <complex>` directly when using its declarations. Introduced in C++98.

## `<valarray>` {#header-valarray}

Include `#include <valarray>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::sqrt` | Square root; negative real input produces a domain error under the implementation’s math handling. |
| `std::abs` | Magnitude; signed minimum has no representable positive result in the same signed type. |
| `std::hypot` | Compute Euclidean magnitude with better overflow/underflow handling than naive squares. |
| `std::isfinite` | Test whether a floating-point number is finite. |
| `std::floor / std::ceil` | Round downward/upward to an integral-valued floating-point result. |
| `std::sin / std::cos` | Trigonometric functions accepting radians. |
| `std::complex<T>` | Complex value with real and imaginary components. |
| `std::conj` | Complex conjugate; norm returns squared magnitude. |
| `std::valarray<T>` | Numeric array with element-wise operations and slice facilities. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [math.cpp]
#include <cassert>
#include <cmath>
int main() {
    assert(std::hypot(3.0, 4.0) == 5.0);
    assert(std::floor(2.9) == 2.0);
    assert(std::isfinite(std::sqrt(4.0)));
}
```

## Use it another way

```cpp [complex-array.cpp]
#include <cassert>
#include <complex>
#include <valarray>
int main() {
    const std::complex<double> z{3.0, 4.0};
    assert(std::abs(z) == 5.0 && std::norm(z) == 25.0);
    const std::valarray<int> values{1, 2, 3};
    const std::valarray<int> doubled = values * 2;
    assert(doubled.sum() == 12);
}
```

## Contracts, cost, and pitfalls

Floating-point math has rounding, overflow, underflow, domain, and pole cases. Check math_errhandling and the relevant errno/floating-environment rules rather than assuming exceptions. Do not compare approximate results blindly with ==; these examples use exactly representable results. Integer std::abs overloads are also declared by cstdlib. Valarray expressions may use proxy/expression types; materialize deliberately. Use an appropriate numerical library for advanced linear algebra.

## See also

[limits](/library/limits) · [numeric](/library/numeric) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
