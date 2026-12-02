# Templates and specialization

A template describes a family of functions, classes, or variables parameterized by types or compile-time values.

## How it works

`template<class T>` introduces a type parameter; `template<std::size_t N>` introduces a value parameter. A function template can infer arguments from a call. Class templates can be partially or fully specialized; function templates cannot be partially specialized, so use overloads. A parameter pack represents zero or more arguments. Template definitions usually belong in headers where instantiation can see them.

## Try it

```cpp [templates.cpp]
#include <array>
#include <cassert>
#include <cstddef>
template<class T, std::size_t N>
T sum(const std::array<T, N>& values) {
    T total{};
    for (const T& value : values) total += value;
    return total;
}
template<class... Ts>
auto add_all(Ts... values) { return (0 + ... + values); }
int main() {
    assert(sum(std::array{1, 2, 3}) == 6);
    assert(add_all(1, 2, 3, 4) == 10);
    assert(add_all() == 0);
}
```

The fold expression (C++17) expands the addition. Its starting zero defines the empty-pack result.

## Another way to use it

```cpp [specialization.cpp]
#include <cassert>
#include <utility>
#include <type_traits>
template<class T> struct Kind { static constexpr bool pointer = false; };
template<class T> struct Kind<T*> { static constexpr bool pointer = true; };
template<class T>
T&& forward_like_argument(std::remove_reference_t<T>& value) {
    return static_cast<T&&>(value);
}
int main() {
    static_assert(Kind<int*>::pointer);
    static_assert(!Kind<int>::pointer);
    int value = 4;
    int& ref = forward_like_argument<int&>(value);
    assert(&ref == &value);
}
```

## Best practices and pitfalls

Prefer `std::forward<T>` to implementing forwarding yourself. A deduced `T&&` can be a forwarding reference; it is not always an ordinary rvalue reference. Dependent type names may need `typename`, and dependent template members may need `template`. Specialize standard templates only in the cases the standard explicitly permits. See [concepts](/language/concepts).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
