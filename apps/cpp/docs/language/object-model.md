# Lifetimes and the object model

Storage is memory; an object is a typed entity whose lifetime has begun in that storage.

## How it works

Valid access requires suitable storage, alignment, lifetime, and type. A reference or view does not by itself extend the referred object’s lifetime. Lifetime extension for a temporary bound to a reference has specific rules and does not propagate through arbitrary function calls. Union members share storage; track which member is active. Use `std::variant` for a checked alternative.

## Try it

```cpp [lifetimes.cpp]
#include <cassert>
#include <memory>
#include <string>
#include <string_view>
int main() {
    const std::string owner = "alive";
    const std::string_view view = owner;
    assert(view == "alive");
    const auto value = std::make_unique<int>(42);
    const int* observer = value.get();
    assert(*observer == 42);
}
```

The observers are valid because their owners remain alive and do not invalidate the underlying storage.

## Another way to use it

```cpp [representation.cpp]
#include <array>
#include <bit>
#include <cassert>
#include <cstddef>
#include <cstdint>
int main() {
    const std::uint32_t value = 0x01020304u;
    const auto bytes = std::bit_cast<std::array<std::byte, sizeof(value)>>(value);
    const auto recovered = std::bit_cast<std::uint32_t>(bytes);
    assert(recovered == value);
}
```

## Best practices and pitfalls

`bit_cast` copies object representation between suitable equally sized trivially copyable types. It does not define a portable network byte order. Do not type-pun unrelated objects through `reinterpret_cast`; character/byte access has special permissions, not arbitrary type access. Placement new and `std::construct_at` are low-level lifetime tools, rarely needed in application code. See [new](/library/new), [memory](/library/memory), and [undefined behavior](/learn/undefined-behavior).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
