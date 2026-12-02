# Iterators and traversal

An iterator identifies a position; a sentinel marks where traversal ends.

## `<iterator>` {#header-iterator}

Include `#include <iterator>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::begin / std::end` | Obtain range positions, including for built-in arrays. |
| `std::next / std::prev` | Return an advanced iterator; prev requires bidirectional traversal. |
| `std::distance` | Count steps; O(1) for random-access pairs and often O(n) otherwise. |
| `std::advance` | Modify an iterator by a distance within its valid range. |
| `std::back_inserter` | Output iterator that calls push_back on the destination. |
| `std::reverse_iterator` | Traverse backward; base() is one position after the corresponding forward element. |
| `std::move_iterator` | Expose element rvalues to an algorithm, enabling moves. |
| `std::ranges::subrange` | Package iterator/sentinel positions as a view; lives only as long as storage permits. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [iterators.cpp]
#include <cassert>
#include <iterator>
#include <list>
int main() {
    const std::list<int> values{10, 20, 30};
    const auto middle = std::next(values.begin());
    assert(*middle == 20 && std::distance(values.begin(), values.end()) == 3);
}
```

## Use it another way

```cpp [reverse.cpp]
#include <algorithm>
#include <cassert>
#include <iterator>
#include <vector>
int main() {
    const std::vector<int> source{1, 2, 3};
    std::vector<int> reversed;
    std::copy(source.rbegin(), source.rend(), std::back_inserter(reversed));
    assert((reversed == std::vector<int>{3, 2, 1}));
}
```

## Contracts, cost, and pitfalls

Input iterators may be single-pass; forward iterators are multi-pass; bidirectional add backward steps; random-access add constant-time jumps; contiguous iterators additionally describe contiguous storage. Do not decrement begin, dereference end, or advance past a valid range. After mutation, consult the container’s invalidation rules. Use std::ranges helpers for iterator/sentinel pairs rather than assuming both ends have the same type.

## See also

[algorithms](/library/algorithm) · [containers](/library/vector) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
