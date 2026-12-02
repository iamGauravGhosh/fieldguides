# Pairs, forwarding, exchange, and small helpers

Utility facilities connect generic code and make transfer or multiple results explicit.

## `<utility>` {#header-utility}

Include `#include <utility>` directly when using its declarations. Introduced in C++98.

## `<initializer_list>` {#header-initializer_list}

Include `#include <initializer_list>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::pair` | Two named positions: first and second; usable with structured bindings. |
| `std::move` | Cast to an rvalue reference to permit resource transfer; does not move by itself. |
| `std::forward` | Preserve a deduced argument value category in a forwarding context. |
| `std::exchange` | Replace an object’s value and return its old value. |
| `std::swap` | Exchange values; cost and exception behavior depend on their type. |
| `std::as_const` | View an lvalue as const without copying. |
| `std::in_range` | Check whether an integer value fits a target integer type. |
| `std::initializer_list` | Borrow a compiler-managed const array used by list initialization. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [exchange.cpp]
#include <cassert>
#include <utility>
int main() {
    int state = 7;
    const int previous = std::exchange(state, 0);
    const std::pair result{previous, true};
    const auto [value, ok] = result;
    assert(value == 7 && ok && state == 0);
    assert(!std::in_range<unsigned>(-1));
}
```

## Use it another way

```cpp [initializer-list.cpp]
#include <cassert>
#include <initializer_list>
int total(std::initializer_list<int> values) {
    int result = 0;
    for (int n : values) result += n;
    return result;
}
int main() { assert(total({1, 2, 3}) == 6); }
```

## Contracts, cost, and pitfalls

Do not retain an initializer_list supplied to a call after its backing array expires. Elements are const, so initializer_list constructors can force copies and are unsuitable for many move-only element constructions. Moving a const object typically selects a copy. Forward only deduced forwarding references with the correct template parameter. `std::unreachable` (C++23) is a promise that control cannot arrive; reaching it is undefined behavior, not a checked assertion.

## See also

[copy/move](/language/special-members) · [tuple](/library/tuple) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
