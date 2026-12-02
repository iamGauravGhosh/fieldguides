# Condition variables and waiting

A condition variable lets a thread wait until protected shared state satisfies a predicate.

## `<condition_variable>` {#header-condition_variable}

Include `#include <condition_variable>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::condition_variable` | Wait with `unique_lock<mutex>`; atomically unlock during wait and relock before returning. |
| `condition_variable::wait` | Use the predicate overload to handle spurious wakeups and already-true state. |
| `condition_variable::wait_for` | Wait up to a relative duration; predicate overload reports whether condition became true. |
| `condition_variable::notify_one` | Wake one waiting thread; it does not store a notification for future waiters. |
| `condition_variable::notify_all` | Wake all waiters, which must each recheck the predicate. |
| `std::condition_variable_any` | Generalized lock support; C++20 includes stop-token-aware waiting forms. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [condition.cpp]
#include <cassert>
#include <condition_variable>
#include <mutex>
#include <thread>
int main() {
    std::mutex mutex;
    std::condition_variable ready;
    bool done = false;
    int value = 0;
    std::jthread worker{[&] {
        {
            const std::lock_guard lock{mutex};
            value = 42; done = true;
        }
        ready.notify_one();
    }};
    std::unique_lock lock{mutex};
    ready.wait(lock, [&] { return done; });
    assert(value == 42);
}
```

## Use it another way

```cpp [timed-wait.cpp]
#include <cassert>
#include <chrono>
#include <condition_variable>
#include <mutex>
int main() {
    std::mutex mutex;
    std::condition_variable condition;
    bool ready = true;
    std::unique_lock lock{mutex};
    const bool result = condition.wait_for(lock, std::chrono::milliseconds{1}, [&] { return ready; });
    assert(result);
}
```

## Contracts, cost, and pitfalls

The predicate is the remembered state; notification alone is not. Protect predicate reads and writes with the same mutex. Spurious wakeups are permitted. A predicate overload is effectively a loop, not a one-time test. Ensure waiting threads finish before destroying the condition variable or protected data. Arrange destruction order so a waiting join cannot deadlock behind a mutex still held by the joining thread.

## See also

[mutex](/library/mutex) · [thread](/library/thread) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
