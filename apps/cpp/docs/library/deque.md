# std::deque: grow at both ends

A deque owns an indexed sequence in separate storage blocks, supporting efficient growth at either end.

## `<deque>` {#header-deque}

Include `#include <deque>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::deque<T>` | Double-ended sequence; unlike vector, elements are not one contiguous allocation. |
| `deque::push_front` | Prepend a value in constant time. |
| `deque::push_back` | Append a value in constant time. |
| `deque::pop_front` | Destroy the first element; requires nonempty. |
| `deque::at` | Checked O(1) access by index. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [deque.cpp]
#include <cassert>
#include <deque>
int main() {
    std::deque<int> jobs{2};
    jobs.push_front(1);
    jobs.push_back(3);
    assert(jobs.at(1) == 2);
    jobs.pop_front();
    assert(jobs.front() == 2);
}
```

## Use it another way

```cpp [deque-queue.cpp]
#include <cassert>
#include <deque>
int main() {
    std::deque<int> jobs{4, 5, 6};
    int sum = 0;
    while (!jobs.empty()) {
        sum += jobs.front();
        jobs.pop_front();
    }
    assert(sum == 15);
}
```

## Contracts, cost, and pitfalls

Random access is O(1), while middle insert/erase is O(n). Insertion at either end invalidates iterators but keeps references to existing elements valid. Middle insertion can invalidate references as well. Past-the-end iterator rules during erasure are subtle: reacquire iterators after structural changes. Do not make a span over a deque. Allocation and element construction may throw.

## See also

[vector](/library/vector) · [queue](/library/queue) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
