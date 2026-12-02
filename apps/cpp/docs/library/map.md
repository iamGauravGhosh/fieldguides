# Ordered maps and multimaps

An ordered map associates keys with values and iterates in key order.

## `<map>` {#header-map}

Include `#include <map>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::map<K,V>` | Unique keys ordered by Compare; lookup, insertion, and erasure are logarithmic. |
| `std::multimap<K,V>` | Multiple values per equivalent key; use equal_range for the group. |
| `map::find` | Return iterator to a matching key or end() without inserting. |
| `map::operator[]` | Return mapped reference, inserting a value-initialized mapped object for an absent key. |
| `map::at` | Return mapped reference; throws std::out_of_range if absent. |
| `map::try_emplace` | Insert only if absent; return iterator and inserted flag. |
| `map::insert_or_assign` | Insert a new key or replace the mapped value. |
| `map::contains` | Return whether an equivalent key exists. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [map.cpp]
#include <cassert>
#include <map>
#include <string>
int main() {
    std::map<std::string, int> counts;
    ++counts["apple"];
    const auto [it, inserted] = counts.try_emplace("pear", 2);
    assert(inserted && it->second == 2);
    assert(counts.at("apple") == 1 && !counts.contains("plum"));
}
```

## Use it another way

```cpp [multimap.cpp]
#include <cassert>
#include <map>
#include <string>
int main() {
    const std::multimap<std::string, int> ages{{"Ada", 36}, {"Ada", 12}};
    const auto [first, last] = ages.equal_range("Ada");
    int total = 0;
    for (auto it = first; it != last; ++it) total += it->second;
    assert(total == 48);
}
```

## Contracts, cost, and pitfalls

Key equivalence is defined by the comparator, not necessarily operator==. Comparators must provide a strict weak ordering. Keys are const within nodes. Insertion does not invalidate existing iterators/references; erasure invalidates erased nodes only. `operator[]` is a write and cannot be used on const maps. Use `find`/`contains` for read-only checks. Allocations and comparisons may throw.

## See also

[unordered_map](/library/unordered_map) · [set](/library/set) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
