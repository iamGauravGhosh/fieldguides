# std::vector: a growable sequence

A vector owns contiguous elements. Start here when you need a list whose size changes.

## `<vector>` {#header-vector}

Include `#include <vector>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::vector<T>` | Construct an empty sequence, a count of elements, a range, or an initializer list. |
| `vector::push_back` | Append one value; amortized O(1). May allocate and invalidate every saved position. |
| `vector::emplace_back` | Construct the appended element from arguments. Not automatically faster than push_back. |
| `vector::at` | Return an element reference; throws std::out_of_range when index >= size(). |
| `vector::operator[]` | Return an element reference; index must be less than size() in C++20/23. |
| `vector::reserve` | Ensure capacity for at least n elements without changing size. |
| `vector::resize` | Change size, constructing or destroying elements. |
| `vector::erase` | Remove a position or interval, returning the next iterator; shifts later elements. |
| `std::erase` | Remove matching values and resize the container; std::erase_if uses a predicate. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [vector-basics.cpp]
#include <cassert>
#include <vector>
int main() {
    std::vector<int> values{10, 20};
    values.reserve(8);
    values.push_back(30);
    values.at(1) = 25;
    assert(values.size() == 3 && values.back() == 30);
    assert(values[1] == 25);
}
```

## Use it another way

```cpp [vector-erase.cpp]
#include <cassert>
#include <vector>
int main() {
    std::vector<int> values{1, 2, 3, 4};
    const auto removed = std::erase_if(values, [](int n) { return n % 2 == 0; });
    assert(removed == 2);
    for (auto it = values.begin(); it != values.end();) {
        if (*it == 1) it = values.erase(it);
        else ++it;
    }
    assert(values.size() == 1 && values.front() == 3);
}
```

## Contracts, cost, and pitfalls

Indexing is O(1); middle insertion/erasure is O(n). Reallocation invalidates all iterators, references, pointers, and spans. Without reallocation, insertion invalidates positions at/after the insertion; erasure invalidates positions at/after the erased element. `push_back` invalidates the old end even without reallocation. `reserve` is not `resize`; reserved slots are not live elements. Allocation and element construction can throw. Prefer values and the rule of zero. The `vector<bool>` specialization uses proxy references and is not a normal contiguous bool array.

## See also

[array](/library/array) · [span](/library/span) · [algorithms](/library/algorithm) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
