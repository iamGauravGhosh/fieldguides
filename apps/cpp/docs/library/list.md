# Linked lists

Linked lists own separately stored nodes. They support cheap relinking when you already know the position.

## `<list>` {#header-list}

Include `#include <list>` directly when using its declarations. Introduced in C++98.

## `<forward_list>` {#header-forward_list}

Include `#include <forward_list>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::list<T>` | Doubly linked list; bidirectional iteration and constant-time single-node insertion. |
| `list::splice` | Transfer nodes without copying elements; allocator compatibility and overlap restrictions apply. |
| `list::sort` | Sort nodes with a strict weak ordering; O(n log n) comparisons. |
| `std::forward_list` | Singly linked list; forward-only traversal and no size() member. |
| `forward_list::insert_after` | Insert after an iterator, or after before_begin(). |
| `forward_list::erase_after` | Erase the element after a valid predecessor; a following element must exist. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [list.cpp]
#include <cassert>
#include <list>
int main() {
    std::list<int> first{3, 1}, second{2};
    first.splice(first.end(), second);
    first.sort();
    assert(second.empty() && first.front() == 1 && first.back() == 3);
}
```

## Use it another way

```cpp [forward-list.cpp]
#include <cassert>
#include <forward_list>
#include <iterator>
int main() {
    std::forward_list<int> values{2, 3};
    values.insert_after(values.before_begin(), 1);
    values.erase_after(values.begin());
    assert(std::distance(values.begin(), values.end()) == 2);
}
```

## Contracts, cost, and pitfalls

There is no O(1) indexing. Finding a position is O(n); per-node allocation and cache locality often make vector faster. Insertion preserves existing element iterators/references; erasure invalidates those to erased elements. Splice preserves references to transferred elements but requires compatible allocators. Use the member sort; std::sort requires random-access iterators. Prefer vector unless node stability or relinking is essential.

## See also

[vector](/library/vector) · [iterator](/library/iterator) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
