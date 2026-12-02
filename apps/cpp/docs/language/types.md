# Types and declarations

A type describes the values an object can hold and the operations you can perform on it.

## How it works

Fundamental types include `bool`, character types, signed/unsigned integers, floating point types, and `void`. Class and enum types let you define your own vocabulary. `int` is at least 16 bits; `long` is not universally 64 bits. Use `<cstdint>` when an exact width is required and available. `std::size_t` is an unsigned type used for sizes.

`const T` prevents modification through that type. `volatile` concerns observable accesses, not thread synchronization. `using Name = Type;` introduces an alias, not a distinct type. `enum class` creates scoped enumerators with no implicit conversion to integers.

## Try it

```cpp [types.cpp]
#include <cassert>
#include <cstdint>
#include <limits>
using Score = int;
enum class Mode { read, write };
int main() {
    const Score score = 12;
    const std::uint_least32_t id = 100;
    const Mode mode = Mode::read;
    assert(score == 12 && id == 100 && mode == Mode::read);
    static_assert(std::numeric_limits<unsigned char>::digits >= 8);
}
```

`Score` remains an `int`; the alias documents intent. `Mode::read` stays inside the enumeration’s scope.

## Another way to use it

```cpp [type-deduction.cpp]
#include <cassert>
#include <type_traits>
int main() {
    int count = 4;
    const int& ref = count;
    auto copy = ref;
    decltype(auto) alias = (count);
    static_assert(std::is_same_v<decltype(copy), int>);
    static_assert(std::is_same_v<decltype(alias), int&>);
    alias = 8;
    assert(count == 8);
}
```

## Best practices and pitfalls

Plain `auto` drops top-level references and const. `decltype(expr)` follows different rules, including the special case for an unparenthesized name. Use `auto&` or `const auto&` when borrowing is intended. Do not use `volatile` as an atomic variable. See [type traits](/library/type_traits).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
