# Container adaptors: stack, queue, and priority queue

Adaptors expose a restricted interface over another container to express how values are consumed.

## `<stack>` {#header-stack}

Include `#include <stack>` directly when using its declarations. Introduced in C++98.

## `<queue>` {#header-queue}

Include `#include <queue>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::stack<T>` | Last-in first-out; top() reads the newest value. |
| `std::queue<T>` | First-in first-out; front() reads the oldest value. |
| `std::priority_queue<T>` | Highest-priority value at top(); by default the largest value. |
| `stack::pop` | Destroy top element and return void; requires nonempty. |
| `queue::pop` | Destroy front element and return void; requires nonempty. |
| `priority_queue::push` | Insert and restore heap order; O(log n) comparisons. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [queue-stack.cpp]
#include <cassert>
#include <queue>
#include <stack>
int main() {
    std::queue<int> line;
    std::stack<int> undo;
    line.push(1); line.push(2);
    undo.push(1); undo.push(2);
    assert(line.front() == 1 && undo.top() == 2);
    line.pop(); undo.pop();
    assert(line.front() == 2 && undo.top() == 1);
}
```

## Use it another way

```cpp [priority.cpp]
#include <cassert>
#include <functional>
#include <queue>
#include <vector>
int main() {
    std::priority_queue<int, std::vector<int>, std::greater<int>> smallest;
    smallest.push(7); smallest.push(2); smallest.push(5);
    assert(smallest.top() == 2);
    smallest.pop();
    assert(smallest.top() == 5);
}
```

## Contracts, cost, and pitfalls

Check empty() before top/front/pop. Pop does not return the removed value; copy or move from the access function first where permitted. A priority_queue top is const to protect heap order. These adaptors expose no iterators. Stack/queue costs follow the underlying container; heap pushes/pops use logarithmic comparisons. Do not mutate priority keys indirectly while stored.

## See also

[deque](/library/deque) · [algorithms](/library/algorithm) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
