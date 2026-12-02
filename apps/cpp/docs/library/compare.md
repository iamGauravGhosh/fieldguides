# Three-way comparison and order categories

Comparison categories represent whether a relation is strong, weak, or only partially ordered.

## `<compare>` {#header-compare}

Include `#include <compare>` directly when using its declarations. Introduced in C++20.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::strong_ordering` | Less, equal, or greater with substitutability semantics. |
| `std::weak_ordering` | Less, equivalent, or greater; equivalent values need not be substitutable. |
| `std::partial_ordering` | Adds unordered, as can occur for floating-point NaN. |
| `std::is_lt` | Test a comparison result against zero; related helpers include is_eq and is_gteq. |
| `std::compare_three_way` | Callable implementing <=> on supported operands. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [compare.cpp]
#include <cassert>
#include <compare>
struct Version { int major, minor; auto operator<=>(const Version&) const = default; };
int main() {
    assert((Version{1, 2} < Version{2, 0}));
    assert(std::is_lt(Version{1, 2} <=> Version{1, 3}));
}
```

## Use it another way

```cpp [partial-order.cpp]
#include <cassert>
#include <compare>
#include <limits>
int main() {
    const double nan = std::numeric_limits<double>::quiet_NaN();
    const auto order = nan <=> 1.0;
    assert(order == std::partial_ordering::unordered);
}
```

## Contracts, cost, and pitfalls

Defaulted class comparison uses members/base classes in declaration order and derives an appropriate comparison category. Do not assume every pair of values is ordered, especially with floating point. Sorting requires strict weak ordering; an arbitrary partially ordered relation may not meet it. Only compare category objects with permitted values such as zero.

## See also

[operator overloading](/language/operators-overloading) · [algorithms](/library/algorithm) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
