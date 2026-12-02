# Flat ordered containers

Flat containers store ordered values in sequence containers for compact storage and fast lookup, trading away node stability.

## `<flat_map>` {#header-flat_map}

Include `#include <flat_map>` directly when using its declarations. Introduced in C++23.

## `<flat_set>` {#header-flat_set}

Include `#include <flat_set>` directly when using its declarations. Introduced in C++23.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::flat_map<K,V>` | Ordered unique keys, usually in separate key and mapped-value vectors. |
| `std::flat_multimap<K,V>` | Ordered duplicate keys with mapped values. |
| `std::flat_set<K>` | Ordered unique keys in a sequence container. |
| `std::flat_multiset<K>` | Ordered duplicate values in a sequence container. |
| `std::sorted_unique` | Tag asserting already-sorted unique input; the precondition must be true. |
| `flat_map::find` | Logarithmic comparisons; returned iterator may be a proxy-based iterator. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [flat-map.cpp]
// std: c++23
// requires: __cpp_lib_flat_map >= 202207L
#include <cassert>
#include <flat_map>
#include <string>
int main() {
    std::flat_map<std::string, int> stock{{"pens", 3}, {"books", 2}};
    stock["pens"] += 1;
    assert(stock.at("pens") == 4);
}
```

## Use it another way

```cpp [flat-set.cpp]
// std: c++23
// requires: __cpp_lib_flat_set >= 202207L
#include <cassert>
#include <flat_set>
int main() {
    std::flat_set<int> values{3, 1, 3};
    values.insert(2);
    assert(values.size() == 3 && *values.begin() == 1);
}
```

## Contracts, cost, and pitfalls

Library support is not implied by C++23 language support. Lookup is logarithmic in comparisons, but insertion/erasure can move O(n) elements. Iterator/reference invalidation follows the sequence-based design and differs from node-based map/set; do not assume stable positions across insertion. Iterators can expose proxy references rather than real pair objects. Sorted tags are contracts, not requests to sort. Use map/set if stable nodes and frequent mutation matter.

## See also

[map](/library/map) · [set](/library/set) · [g++ support](/gcc/standards) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
