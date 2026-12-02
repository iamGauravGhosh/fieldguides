# References and pointers

A reference aliases an object. A pointer is a value that may identify an object or be null.

## How it works

A reference must be initialized and cannot later be reseated. Assignment through a reference modifies the referred object. `T*` can be reseated; `nullptr` represents no object. `const T*` prevents modification through that pointer; `T* const` prevents reseating. A non-null pointer can still dangle. Pointer arithmetic is defined only within an array and its one-past position under the relevant rules.

## Try it

```cpp [references.cpp]
#include <cassert>
void increase(int& target) { ++target; }
int read_or_zero(const int* value) { return value ? *value : 0; }
int main() {
    int score = 9;
    int& alias = score;
    alias = 10;
    increase(score);
    assert(read_or_zero(&score) == 11);
    assert(read_or_zero(nullptr) == 0);
}
```

`&score` obtains an address; `*value` accesses the pointed-to object after checking the optional pointer.

## Another way to use it

```cpp [reference-wrapper.cpp]
#include <cassert>
#include <functional>
#include <vector>
int main() {
    int left = 1, right = 2;
    std::vector<std::reference_wrapper<int>> values{left, right};
    values[0].get() = 7;
    assert(left == 7);
}
```

## Best practices and pitfalls

Containers cannot directly contain references; `reference_wrapper` can store a reseatable borrowing wrapper. It still requires the original object to remain alive. An rvalue reference `T&&` enables move operations; a named rvalue-reference variable is itself an lvalue expression. See [copy and move](/language/special-members).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
