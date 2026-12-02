# Functions and overloads

A function packages an operation behind a name, parameters, and a return type.

## How it works

Pass small values by value. Use `const T&` to borrow a larger object for reading; use `T&` for a required mutable object and `T*` for an optional borrowed object. Return useful results by value. Overloads share a name but differ in parameter lists; the return type alone cannot distinguish them. Default arguments are filled in at the call site.

## Try it

```cpp [functions.cpp]
#include <cassert>
#include <string>
#include <string_view>
int square(int value) { return value * value; }
std::string greet(std::string_view name, std::string_view prefix = "Hello") {
    return std::string{prefix} + ", " + std::string{name};
}
void increment(int& value) { ++value; }
int main() {
    int n = 4;
    increment(n);
    assert(square(n) == 25);
    assert(greet("Ada") == "Hello, Ada");
}
```

The parameter `value` in `square` is a copy. The reference in `increment` names the caller’s object.

## Another way to use it

```cpp [overloads.cpp]
#include <cassert>
#include <string_view>
int length(int value) { return value < 0 ? -1 : value; }
std::size_t length(std::string_view text) { return text.size(); }
int main() {
    const auto a = length(3);
    const auto b = length(std::string_view{"abc"});
    int (*operation)(int) = length;
    assert(a == 3 && b == 3 && operation(2) == 2);
}
```

## Best practices and pitfalls

Overload resolution ranks viable conversions; ambiguous calls are errors. Function pointers describe an exact signature. Recursion requires a termination condition and uses call-stack resources. Never return a reference or pointer to a local automatic object. Use `[[nodiscard]]` for results callers should inspect. See [functional](/library/functional).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
