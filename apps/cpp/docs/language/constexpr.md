# Compile-time programming

A constant expression can be evaluated during translation. Compile-time checks catch some errors before the program runs.

## How it works

`constexpr` functions may run at compile time when the call meets the constant-expression rules, and can also run at runtime. `consteval` (C++20) requires immediate evaluation. `constinit` (C++20) requires static initialization of a variable but does not make it immutable. `if constexpr` (C++17) discards a branch during template instantiation. `static_assert` verifies a constant condition.

## Try it

```cpp [compile-time.cpp]
#include <array>
#include <cassert>
constexpr int square(int value) { return value * value; }
consteval int capacity(int value) { return value * 2; }
constinit int requests = 0;
int main() {
    static_assert(square(5) == 25);
    std::array<int, capacity(3)> values{};
    ++requests;
    assert(values.size() == 6 && requests == 1);
}
```

Only `capacity` requires immediate evaluation. `requests` remains mutable after its static initialization.

## Another way to use it

```cpp [constexpr-if.cpp]
#include <cassert>
#include <string>
#include <type_traits>
template<class T>
std::string describe(const T& value) {
    if constexpr (std::is_integral_v<T>) return std::to_string(value);
    else return value;
}
int main() {
    assert(describe(42) == "42");
    assert(describe(std::string{"hello"}) == "hello");
}
```

## Best practices and pitfalls

Constant evaluation does not permit arbitrary I/O or undefined behavior. `const` alone does not force compile-time evaluation. Use C++23 `if consteval` when compile-time and runtime implementations intentionally differ. See [type_traits](/library/type_traits) and [versions](/language/versions).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
