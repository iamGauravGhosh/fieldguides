# std::array: fixed-size values

An array owns a fixed number of contiguous values with the size encoded in its type.

## `<array>` {#header-array}

Include `#include <array>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::array<T,N>` | Fixed-size aggregate; initialize with braces. N can be zero. |
| `array::fill` | Assign one value to every element, O(N). |
| `array::at` | Checked access, throwing std::out_of_range. |
| `std::get` | Access a compile-time index; the index must be in range. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [array.cpp]
#include <array>
#include <cassert>
int main() {
    std::array<int, 3> values{};
    values.fill(7);
    values[1] = 8;
    assert(values.size() == 3 && values.at(1) == 8);
}
```

## Use it another way

```cpp [array-bindings.cpp]
#include <array>
#include <cassert>
int main() {
    std::array values{2, 5};
    auto& [left, right] = values;
    left += right;
    assert(std::get<0>(values) == 7);
}
```

## Contracts, cost, and pitfalls

No dynamic allocation is performed by the array itself. Its size never changes, so ordinary element assignment does not invalidate positions. Element swap/assignment can still throw depending on T. `front`, `back`, and dereferencing `begin()` require a nonempty array. `std::array<int,3> a;` leaves integer elements uninitialized; use `{}`.

## See also

[vector](/library/vector) · [span](/library/span) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
