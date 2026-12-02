# Attributes and diagnostics

Attributes communicate intent to the compiler while keeping declarations readable.

## How it works

Standard attributes use `[[...]]`. `[[nodiscard]]` warns about ignored important results; `[[maybe_unused]]` documents intentional non-use; `[[deprecated("reason")]]` marks an old API; `[[fallthrough]]` marks a switch transition. C++20 `[[likely]]` and `[[unlikely]]` are optimization hints, not correctness rules. `[[no_unique_address]]` permits overlapping storage for a member in specified ways.

## Try it

```cpp [attributes.cpp]
#include <cassert>
[[nodiscard]] int doubled(int value) { return value * 2; }
int main() {
    [[maybe_unused]] const int debug_value = 7;
    const int result = doubled(4);
    assert(result == 8);
}
```

A warning is useful feedback but not runtime validation. Do not silence a nodiscard warning without checking whether a failure value was missed.

## Another way to use it

```cpp [alignment.cpp]
#include <cassert>
#include <cstdint>
struct alignas(64) Counter { int value = 0; };
int main() {
    Counter count;
    static_assert(alignof(Counter) >= 64);
    assert(reinterpret_cast<std::uintptr_t>(&count) % 64 == 0);
}
```

## Best practices and pitfalls

`alignas` is an alignment specifier, not an attribute. Use hints only after measurement. GNU attributes such as `__attribute__` are extensions; keep them separate from standard code. See [GNU extensions](/gcc/extensions) and [warnings](/gcc/tooling).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
