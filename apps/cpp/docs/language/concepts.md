# Concepts and constraints

A concept names a requirement on template arguments so errors can be reported at the interface.

## How it works

A `requires` clause restricts a template candidate. A requires-expression can check whether an expression is valid, whether a type exists, or whether an operation has a result satisfying another concept. Standard concepts such as `std::integral` and `std::regular` provide reusable vocabulary. Some requirements are semantic: compiling an expression does not prove it behaves correctly.

## Try it

```cpp [concepts.cpp]
#include <cassert>
#include <cstddef>
#include <concepts>
template<std::integral T>
constexpr bool even(T value) { return value % 2 == 0; }
int main() {
    static_assert(even(4));
    assert(!even(7));
    // even(2.5); // rejected: double does not satisfy integral
}
```

The constraint makes a floating point call ineligible before compiling `%` in the function body.

## Another way to use it

```cpp [requires.cpp]
#include <cassert>
#include <cstddef>
#include <concepts>
#include <string>
template<class T>
concept HasSize = requires(const T& value) {
    { value.size() } -> std::convertible_to<std::size_t>;
};
std::size_t measured(const HasSize auto& value) { return value.size(); }
int main() {
    assert(measured(std::string{"abc"}) == 3);
}
```

## Best practices and pitfalls

Name meaningful capabilities rather than constraining a template to one concrete type. Avoid concepts that accidentally require more operations than the implementation uses. Constraint subsumption helps choose overloads, but logical similarity alone does not guarantee the compiler considers constraints equivalent. See [concepts header](/library/concepts).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
