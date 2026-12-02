# Tuples and multiple results

A tuple holds a fixed heterogeneous sequence: different positions may have different types.

## `<tuple>` {#header-tuple}

Include `#include <tuple>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::tuple<Ts...>` | Store a fixed collection of independently typed values. |
| `std::make_tuple` | Construct a tuple of decayed values, with special handling for reference_wrapper. |
| `std::tie` | Create a tuple of lvalue references for assignment or comparison. |
| `std::get<I>` | Access one position; `get<T>` requires T to occur exactly once. |
| `std::apply` | Invoke a callable with tuple elements as arguments. |
| `std::tuple_cat` | Concatenate tuple-like input into a tuple. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [tuple.cpp]
#include <cassert>
#include <string>
#include <tuple>
auto person() { return std::tuple{std::string{"Ada"}, 36}; }
int main() {
    const auto [name, age] = person();
    assert(name == "Ada" && age == 36);
}
```

## Use it another way

```cpp [tuple-apply.cpp]
#include <cassert>
#include <tuple>
int main() {
    const auto args = std::make_tuple(2, 3);
    const int total = std::apply([](int a, int b) { return a + b; }, args);
    int left = 0, right = 0;
    std::tie(left, right) = args;
    assert(total == 5 && left == 2 && right == 3);
}
```

## Contracts, cost, and pitfalls

Use a named struct when positions have enduring domain meaning; fields are clearer than get<2>. Tuples of references borrow and can dangle. Tuple comparisons are lexicographic and can propagate element comparison exceptions. Structured bindings with auto copy; auto& borrows. Do not use tie with temporaries that cannot bind to its non-const lvalue references.

## See also

[utility](/library/utility) · [initialization](/language/initialization) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
