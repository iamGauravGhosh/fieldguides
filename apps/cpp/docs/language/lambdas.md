# Lambdas and callables

A lambda creates a small function object at the point where you need behavior.

## How it works

A lambda has captures `[]`, parameters `()`, optional specifiers, and a body. Capture by value copies state; capture by reference borrows it. `mutable` allows changes to captured copies. Generic lambdas use `auto` parameters; C++20 also permits explicit template parameter lists. Capturing `this` borrows the object, while `[*this]` (C++17) captures a copy.

## Try it

```cpp [lambda-sort.cpp]
#include <algorithm>
#include <cassert>
#include <string>
#include <vector>
int main() {
    std::vector<std::string> names{"Bjarne", "Ada", "Grace"};
    std::ranges::sort(names, [](const auto& a, const auto& b) {
        return a.size() < b.size();
    });
    assert(names.front() == "Ada");
    const int limit = 4;
    const auto short_name = [limit](const std::string& name) {
        return name.size() < static_cast<std::size_t>(limit);
    };
    assert(short_name(names.front()));
}
```

The comparator must impose a strict weak ordering. Using `<=` instead of `<` would violate that contract.

## Another way to use it

```cpp [lambda-owner.cpp]
#include <cassert>
#include <memory>
int main() {
    auto counter = [value = std::make_unique<int>(0)]() mutable {
        return ++*value;
    };
    assert(counter() == 1);
    assert(counter() == 2);
}
```

## Best practices and pitfalls

An init-capture can move ownership into a closure. Such a closure may be move-only and cannot be stored in `std::function`, which needs a copyable target. Never return a closure borrowing a local variable by reference. Prefer explicit captures when a lambda escapes its scope. See [functional](/library/functional).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
