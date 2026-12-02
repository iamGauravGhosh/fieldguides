# Arrays and strings

An array contains contiguous elements. A string is an owning sequence of characters.

## How it works

Built-in arrays have a fixed bound and often decay to pointers, losing size information. `std::array<T,N>` preserves the bound in its type. `std::vector<T>` owns a dynamic sequence. String literals are arrays with a terminating zero; modifying a literal is invalid. `std::string` tracks its length and can contain embedded zero bytes.

## Try it

```cpp [arrays.cpp]
#include <array>
#include <cassert>
#include <span>
int sum(std::span<const int> values) {
    int result = 0;
    for (int value : values) result += value;
    return result;
}
int main() {
    int built_in[]{1, 2, 3};
    const std::array<int, 2> fixed{4, 5};
    assert(sum(built_in) == 6 && sum(fixed) == 9);
}
```

`span` takes either kind of array without copying. It remembers a size, but C++20 `operator[]` still requires a valid index.

## Another way to use it

```cpp [strings.cpp]
#include <cassert>
#include <string>
#include <string_view>
int main() {
    using namespace std::string_literals;
    const auto text = "A\0B"s;
    assert(text.size() == 3);
    const std::string_view view{text.data(), text.size()};
    assert(view.substr(2) == "B");
}
```

## Best practices and pitfalls

Use `.c_str()` only while the string remains alive and unmodified as required by the receiving API. A string view need not be zero-terminated. Byte counts are not Unicode character counts; UTF-8 text can use several bytes per character. See [string](/library/string) and [string_view](/library/string_view).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
