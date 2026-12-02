# std::variant: one of a known set

Variant owns one active alternative selected from a compile-time list of types.

## `<variant>` {#header-variant}

Include `#include <variant>` directly when using its declarations. Introduced in C++17.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::variant<Ts...>` | Type-safe union; default construction initializes its first alternative when possible. |
| `std::visit` | Invoke a visitor valid for every relevant alternative combination. |
| `std::get<T>` | Access a unique alternative type; throws bad_variant_access if inactive. |
| `std::get_if<T>` | Pointer access returning nullptr if the alternative is inactive. |
| `std::holds_alternative<T>` | Test which unique type is active. |
| `std::monostate` | Empty value useful as the first alternative. |
| `variant::emplace` | Replace the active alternative; exceptions can leave a valueless state. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [variant.cpp]
#include <cassert>
#include <string>
#include <variant>
int main() {
    std::variant<int, std::string> value = 42;
    assert(std::holds_alternative<int>(value));
    value = "Ada";
    if (const auto* text = std::get_if<std::string>(&value)) assert(*text == "Ada");
}
```

## Use it another way

```cpp [visit.cpp]
#include <cassert>
#include <string>
#include <type_traits>
#include <variant>
int main() {
    const std::variant<int, std::string> value = std::string{"hello"};
    const auto size = std::visit([](const auto& item) -> std::size_t {
        if constexpr (std::is_same_v<std::decay_t<decltype(item)>, int>) return 1;
        else return item.size();
    }, value);
    assert(size == 5);
}
```

## Contracts, cost, and pitfalls

Visitation must compile for all alternatives even if your test uses only one. Ordinary visit requires compatible return types/value categories across alternatives. Duplicate alternative types require index-based access. Variant stores the alternative internally rather than a polymorphic base allocation. References to an old alternative are invalid after replacement. Check valueless_by_exception in code where throwing replacement operations matter.

## See also

[any](/library/any) · [inheritance](/language/inheritance) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
