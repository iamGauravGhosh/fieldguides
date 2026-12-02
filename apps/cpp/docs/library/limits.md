# Numeric limits, integer widths, and floating types

Query numeric properties instead of assuming widths, ranges, or floating-point precision.

## `<limits>` {#header-limits}

Include `#include <limits>` directly when using its declarations. Introduced in C++98.

## `<cstdint>` {#header-cstdint}

Include `#include <cstdint>` directly when using its declarations. Introduced in C++11.

## `<climits>` {#header-climits}

Include `#include <climits>` directly when using its declarations. Introduced in C++98.

## `<cfloat>` {#header-cfloat}

Include `#include <cfloat>` directly when using its declarations. Introduced in C++98.

## `<cstddef>` {#header-cstddef}

Include `#include <cstddef>` directly when using its declarations. Introduced in C++98.

## `<stdfloat>` {#header-stdfloat}

Include `#include <stdfloat>` directly when using its declarations. Introduced in C++23.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::numeric_limits<T>` | Properties such as min(), max(), lowest(), digits, epsilon(), and is_iec559. |
| `std::int32_t` | Optional exact-width signed integer; uint32_t is the unsigned counterpart. |
| `std::int_least32_t` | Integer type with at least the requested width. |
| `std::size_t` | Unsigned result type of sizeof; not a universal replacement for every integer. |
| `std::ptrdiff_t` | Signed result type for representable pointer differences within an array. |
| `std::byte` | Byte representation enum with bitwise operations, not a character or arithmetic integer. |
| `std::float32_t` | Optional extended floating-point alias when the implementation supports it. |
| `CHAR_BIT` | Bits per byte from climits; at least 8, not universally 8. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [numeric-limits.cpp]
#include <cassert>
#include <limits>
int main() {
    static_assert(std::numeric_limits<int>::is_integer);
    static_assert(std::numeric_limits<unsigned>::min() == 0);
    assert(std::numeric_limits<double>::min() > 0);
    assert(std::numeric_limits<double>::lowest() < 0);
}
```

## Use it another way

```cpp [integer-widths.cpp]
#include <cassert>
#include <cstddef>
#include <cstdint>
#include <limits>
int main() {
    std::uint_least32_t id = 42;
    const std::byte flags{0x0f};
    assert(id == 42 && std::to_integer<unsigned>(flags) == 15);
    static_assert(std::numeric_limits<std::uint_least32_t>::digits >= 32);
}
```

## Contracts, cost, and pitfalls

For floating-point types, min() is the smallest positive normalized value, while lowest() is the most negative finite value. epsilon() is spacing near 1, not a universal tolerance. Exact-width integer typedefs and individual stdfloat aliases are conditional. Do not assume long matches a pointer width. size_t arithmetic wraps unsigned; check before subtracting. stdfloat availability is implementation/target-dependent, and no float32_t is assumed by the examples.

## See also

[operators](/language/operators) · [math](/library/cmath) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
