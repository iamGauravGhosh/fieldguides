# Hash maps and hash sets

Unordered containers group keys by hash for fast average lookup without sorted iteration.

## `<unordered_map>` {#header-unordered_map}

Include `#include <unordered_map>` directly when using its declarations. Introduced in C++11.

## `<unordered_set>` {#header-unordered_set}

Include `#include <unordered_set>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::unordered_map<K,V>` | Unique keys with mapped values; average O(1), worst-case O(n) lookup. |
| `std::unordered_multimap` | Duplicate key/value entries. |
| `std::unordered_set<T>` | Unique values using Hash and KeyEqual. |
| `std::unordered_multiset` | Duplicate values using hash lookup. |
| `unordered_map::reserve` | Request enough buckets for a desired element count under the load factor. |
| `unordered_map::rehash` | Rebuild bucket layout, invalidating iterators. |
| `unordered_map::find` | Find a key without insertion. |
| `unordered_map::try_emplace` | Insert mapped value only if the key is absent. |
| `unordered_map::contains` | Boolean presence test. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [hash-count.cpp]
#include <cassert>
#include <string>
#include <unordered_map>
int main() {
    std::unordered_map<std::string, int> counts;
    counts.reserve(10);
    for (const auto* word : {"red", "blue", "red"}) ++counts[word];
    assert(counts.at("red") == 2);
    assert(!counts.contains("green"));
}
```

## Use it another way

```cpp [hash-set.cpp]
#include <cassert>
#include <string>
#include <unordered_set>
int main() {
    std::unordered_set<std::string> seen;
    const bool first = seen.insert("Ada").second;
    const bool second = seen.insert("Ada").second;
    const auto erased = seen.erase("Ada");
    assert(first && !second && erased == 1);
}
```

## Contracts, cost, and pitfalls

Equivalent keys must have equal hashes. Never rely on iteration order, including across compiler releases. Rehash invalidates iterators but not references/pointers to elements; erasure invalidates those to erased elements. Reserve before a planned insertion batch. Adversarial collisions can degrade performance; standard hash functions are not cryptographic. `operator[]` inserts just as it does in map.

## See also

[ordered maps](/library/map) · [functional](/library/functional) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
