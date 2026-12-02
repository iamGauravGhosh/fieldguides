# Initialization and deduction

Initialization gives an object its first value. Assignment changes an already existing object.

## How it works

`int count{};` value-initializes to zero. `int count;` leaves a local scalar uninitialized. Braced initialization rejects narrowing conversions such as a runtime `double` to `int`. Constructors taking `std::initializer_list` are preferred by list initialization, which can change meaning. Class template argument deduction (C++17) can infer template arguments from initializers.

## Try it

```cpp [initialization.cpp]
#include <cassert>
#include <vector>
int main() {
    int count{};
    std::vector<int> repeated(3, 7);
    std::vector<int> listed{3, 7};
    assert(count == 0);
    assert(repeated.size() == 3 && repeated[0] == 7);
    assert(listed.size() == 2 && listed[0] == 3);
}
```

The parentheses request three copies of 7; the braces request the elements 3 and 7. Neither spelling is universally preferable.

## Another way to use it

```cpp [structured-bindings.cpp]
#include <array>
#include <cassert>
#include <utility>
struct Point { int x; int y; };
int main() {
    Point p{.x = 2, .y = 5};
    auto& [x, y] = p;
    x += y;
    const std::pair result{7, true};
    const auto [value, ok] = result;
    const std::array numbers{1, 2, 3};
    assert(p.x == 7 && value == 7 && ok && numbers.size() == 3);
}
```

## Best practices and pitfalls

Designated initializers (C++20) work with aggregates, follow member declaration order, and cannot mix positional and designated forms in the same initializer list. Structured bindings (C++17) can copy or borrow depending on the declaration. Avoid `auto x{1, 2};`; use an explicit container. See [initializer_list](/library/utility#header-initializer_list).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
