# Mutexes and RAII locks

A mutex protects shared state when every conflicting access uses the same synchronization protocol.

## `<mutex>` {#header-mutex}

Include `#include <mutex>` directly when using its declarations. Introduced in C++11.

## `<shared_mutex>` {#header-shared_mutex}

Include `#include <shared_mutex>` directly when using its declarations. Introduced in C++14.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::mutex` | Exclusive mutual exclusion; do not recursively lock the same mutex. |
| `std::lock_guard` | Acquire at construction and release at destruction. |
| `std::unique_lock` | Movable flexible lock supporting unlock/relock and condition-variable waits. |
| `std::scoped_lock` | RAII lock for one or several mutexes, using deadlock-avoidance locking. |
| `std::shared_mutex` | Shared reader and exclusive writer ownership. |
| `std::shared_timed_mutex` | Shared mutex with timed acquisition. |
| `std::shared_lock` | RAII wrapper for shared ownership. |
| `std::call_once` | Run initialization once for a given once_flag, retrying after a throwing invocation. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [mutex.cpp]
#include <cassert>
#include <mutex>
#include <thread>
int main() {
    int count = 0;
    std::mutex mutex;
    auto work = [&] {
        for (int i = 0; i < 100; ++i) {
            const std::lock_guard lock{mutex};
            ++count;
        }
    };
    std::jthread a{work}, b{work};
    a.join(); b.join();
    assert(count == 200);
}
```

## Use it another way

```cpp [multi-lock.cpp]
#include <cassert>
#include <mutex>
int main() {
    std::mutex first, second;
    int left = 3, right = 4;
    {
        const std::scoped_lock lock{first, second};
        left += right;
        right = 0;
    }
    assert(left == 7 && right == 0);
}
```

## Contracts, cost, and pitfalls

Name the lock object: a temporary lock_guard is destroyed immediately. Keep critical sections short. Avoid calling unknown code while holding a lock. Lock multiple mutexes with scoped_lock rather than inconsistent manual ordering. All access to the protected invariant must participate, not just writes. Recursive mutexes can hide design problems. Timed lock failure must be handled. Neither mutex nor shared_mutex guarantees a universal fairness policy.

## See also

[condition variables](/library/condition_variable) · [threads](/library/thread) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
