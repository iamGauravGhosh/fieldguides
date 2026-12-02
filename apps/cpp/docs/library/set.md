# Ordered sets and multisets

A set owns keys in sorted order. A multiset permits several equivalent keys.

## `<set>` {#header-set}

Include `#include <set>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::set<T>` | Unique ordered values with logarithmic key lookup. |
| `std::multiset<T>` | Ordered duplicate values. |
| `set::insert` | Return iterator and inserted flag for a unique-key set. |
| `set::lower_bound` | First position whose key is not less than the search key. |
| `set::erase` | By key removes all equivalents; by iterator removes one element. |
| `set::contains` | Test key presence without changing the container. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [set.cpp]
#include <cassert>
#include <set>
int main() {
    std::set<int> values{3, 1, 3};
    const auto [it, inserted] = values.insert(2);
    assert(inserted && *it == 2 && values.size() == 3);
    assert(*values.lower_bound(2) == 2);
}
```

## Use it another way

```cpp [multiset.cpp]
#include <cassert>
#include <set>
int main() {
    std::multiset<int> values{1, 1, 2};
    values.erase(values.find(1));
    assert(values.count(1) == 1);
    assert(values.erase(1) == 1);
}
```

## Contracts, cost, and pitfalls

Do not modify keys through iterators: changing order would break the container. Use extract/modify/reinsert (C++17) when a key must change. Insertions preserve existing positions and erasure invalidates erased nodes only. A comparator must be a strict weak ordering. In a multiset, erase(key) removes every equivalent key; erase(iterator) removes just that node.

## See also

[map](/library/map) · [unordered sets](/library/unordered_map) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
