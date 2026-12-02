# std::optional: a value or absence

Optional models a result that may contain no value, without inventing a sentinel such as -1.

## `<optional>` {#header-optional}

Include `#include <optional>` directly when using its declarations. Introduced in C++17.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::optional<T>` | Either an engaged T stored inside the optional or an empty state. |
| `std::nullopt` | Explicit empty-state token. |
| `optional::has_value` | Return whether a value exists; operator bool does the same. |
| `optional::value` | Return a reference to the value; throws bad_optional_access if empty. |
| `optional::operator*` | Unchecked access; requires an engaged optional. |
| `optional::value_or` | Return a copy/move of the contained value or a converted fallback. |
| `optional::reset` | Destroy any contained value, leaving empty. |
| `optional::transform` | Map a present value; and_then chains operations returning optionals. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [optional.cpp]
#include <cassert>
#include <optional>
#include <string_view>
std::optional<int> digit(char c) {
    if (c < '0' || c > '9') return std::nullopt;
    return c - '0';
}
int main() {
    if (const auto number = digit('7')) assert(*number == 7);
    assert(digit('x').value_or(0) == 0);
}
```

## Use it another way

```cpp [optional-state.cpp]
#include <cassert>
#include <optional>
#include <string>
int main() {
    std::optional<std::string> title;
    title.emplace(3, 'x');
    assert(title.value() == "xxx");
    title.reset();
    assert(!title);
}
```

## Contracts, cost, and pitfalls

Optional owns its contained object; pointers/references to it expire when it is reset, replaced, or destroyed. Optional itself needs no separate dynamic allocation, though T may allocate. An optional bool has two levels of truth: if(opt) asks whether the optional is engaged, not whether its bool is true. value_or evaluates its fallback argument eagerly. Use expected when the reason for failure matters.

## See also

[expected](/library/expected) · [variant](/library/variant) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
