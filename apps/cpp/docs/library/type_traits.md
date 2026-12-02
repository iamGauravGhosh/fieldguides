# Type traits and runtime type information

Traits query or transform types at compile time. Runtime type information identifies polymorphic dynamic types where needed.

## `<type_traits>` {#header-type_traits}

Include `#include <type_traits>` directly when using its declarations. Introduced in C++11.

## `<typeinfo>` {#header-typeinfo}

Include `#include <typeinfo>` directly when using its declarations. Introduced in C++98.

## `<typeindex>` {#header-typeindex}

Include `#include <typeindex>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::is_same_v` | True when two types are identical; _v is the C++17 value shorthand. |
| `std::remove_cvref_t` | Strip top-level const/volatile and reference. |
| `std::is_integral` | Check whether a type is an integral type, including bool and character types. |
| `std::is_trivially_copyable` | Query a property relevant to representation copying. |
| `std::enable_if` | Enable a template type only when a condition holds; often replaced by concepts. |
| `std::is_constant_evaluated` | Ask whether evaluation occurs in a manifestly constant-evaluated context. |
| `std::type_info` | Descriptor returned by typeid; name() spelling is implementation-defined. |
| `std::type_index` | Copyable comparable/hashable wrapper around type_info. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [traits.cpp]
#include <type_traits>
static_assert(std::is_same_v<std::remove_cvref_t<const int&>, int>);
static_assert(std::is_integral_v<unsigned>);
static_assert(!std::is_integral_v<double>);
int main() {}
```

## Use it another way

```cpp [type-index.cpp]
#include <cassert>
#include <string>
#include <typeindex>
#include <typeinfo>
#include <unordered_map>
int main() {
    std::unordered_map<std::type_index, std::string> labels;
    labels.emplace(typeid(int), "integer");
    assert(labels.at(typeid(int)) == "integer");
}
```

## Contracts, cost, and pitfalls

Prefer concepts for readable interface requirements. Traits often require complete types; consult individual requirements before querying incomplete types. `typeid` on a polymorphic glvalue observes the dynamic type; otherwise the static type is used. Dereferencing a null polymorphic pointer in typeid throws bad_typeid. Do not treat type_info::name as a portable user-facing or persistent identifier.

## See also

[concepts](/library/concepts) · [templates](/language/templates) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
