# std::any: an open-ended value

Any holds one copy-constructible value whose concrete type is discovered at runtime.

## `<any>` {#header-any}

Include `#include <any>` directly when using its declarations. Introduced in C++17.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::any` | Owning, type-erased container for a copyable value. |
| `std::any_cast<T>` | Value/reference form requires exact stored type and throws bad_any_cast on mismatch. |
| `std::any_cast<T>(&value)` | Pointer form returns nullptr on mismatch instead of throwing. |
| `any::type` | Inspect the stored type_info, or typeid(void) when empty. |
| `any::reset` | Destroy stored value and become empty. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [any.cpp]
#include <any>
#include <cassert>
#include <string>
int main() {
    std::any value = 42;
    assert(std::any_cast<int>(value) == 42);
    value = std::string{"text"};
    assert(std::any_cast<std::string>(&value) != nullptr);
    assert(std::any_cast<int>(&value) == nullptr);
}
```

## Use it another way

```cpp [any-ref.cpp]
#include <any>
#include <cassert>
#include <string>
int main() {
    std::any value = std::string{"Ada"};
    std::any_cast<std::string&>(value) += "!";
    assert(std::any_cast<const std::string&>(value) == "Ada!");
}
```

## Contracts, cost, and pitfalls

Any does not perform numeric conversions: storing int then casting to long fails. It may allocate; small-object optimization is implementation-dependent. Avoid using any where a clear struct, template, or variant expresses the actual contract. The stored type must be copy constructible; use other designs for move-only ownership. References from any_cast borrow the stored object and expire when it is replaced or destroyed.

## See also

[variant](/library/variant) · [type information](/library/type_traits) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
