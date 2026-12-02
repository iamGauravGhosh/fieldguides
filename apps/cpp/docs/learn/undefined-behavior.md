# Undefined behavior

Undefined behavior means the C++ standard places no requirements on that execution. A crash is only one possible outcome. An apparently correct answer does not prove the program was valid.

## Common causes

| Mistake | Safer habit |
| --- | --- |
| Read an uninitialized scalar | Initialize it, for example `int count{};` |
| Read past a vector’s last element | Validate the index or use `.at()` |
| Dereference an expired pointer or view | Keep the owner alive and avoid invalidating mutations |
| Overflow a signed integer | Check bounds before arithmetic |
| Access shared mutable data without synchronization | Use a mutex or a carefully designed atomic protocol |
| Delete through a base without a virtual destructor | Give owning polymorphic interfaces a virtual destructor |
| Use the wrong format or variadic argument type | Prefer typed streams or formatting |

## Prevent overflow before it happens

```cpp [checked-add.cpp]
#include <cassert>
#include <limits>
#include <optional>

std::optional<int> add(int a, int b) {
    if (b > 0 && a > std::numeric_limits<int>::max() - b) return {};
    if (b < 0 && a < std::numeric_limits<int>::min() - b) return {};
    return a + b;
}
int main() {
    assert(add(20, 22).value() == 42);
    assert(!add(std::numeric_limits<int>::max(), 1));
}
```

Computing the overflowing sum and checking afterward is already too late. Unsigned arithmetic wraps modulo its range; that is defined but can still be a logic error.

## Different kinds of uncertainty

**Implementation-defined** behavior requires the implementation to document its choice, such as whether plain `char` is signed. **Unspecified** behavior permits several choices without requiring documentation. Neither term means undefined behavior. Do not write code that needs a particular function-argument evaluation order.

AddressSanitizer and UndefinedBehaviorSanitizer find many mistakes in executed paths; they do not prove that all inputs are safe. See [tooling](/gcc/tooling) and [the object model](/language/object-model).
