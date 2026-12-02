# Threads and cooperative cancellation

Threads run work concurrently. Correct programs make ownership, synchronization, and termination explicit.

## `<thread>` {#header-thread}

Include `#include <thread>` directly when using its declarations. Introduced in C++11.

## `<stop_token>` {#header-stop_token}

Include `#include <stop_token>` directly when using its declarations. Introduced in C++20.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::thread` | Start a thread; destruction while joinable calls terminate. |
| `std::jthread` | Joining thread that requests stop and joins in its destructor. |
| `std::thread::join` | Wait for completion; successful join synchronizes with thread completion. |
| `std::this_thread::sleep_for` | Request a delay; actual delay can be longer. |
| `std::stop_token` | Observe a cooperative stop request. |
| `std::stop_source` | Issue a stop request; it does not forcibly kill a thread. |
| `std::stop_callback` | Register a callback invoked as part of stop request handling. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [jthread.cpp]
#include <cassert>
#include <thread>
int main() {
    int result = 0;
    {
        std::jthread worker{[&result] { result = 42; }};
    } // join before reading result
    assert(result == 42);
}
```

## Use it another way

```cpp [stop-token.cpp]
#include <cassert>
#include <stop_token>
int main() {
    std::stop_source source;
    const auto token = source.get_token();
    assert(!token.stop_requested());
    const bool requested = source.request_stop();
    assert(requested);
    assert(token.stop_requested());
}
```

## Contracts, cost, and pitfalls

Compile/link threaded GNU examples with -pthread. A stop request only works if the task cooperates; a jthread can still block during destruction. Do not detach a thread borrowing local objects. Sharing variables needs synchronization even when it appears to work on one machine. join is a synchronization point, which is why the first example can safely read result afterward. hardware_concurrency is a hint and may return zero.

## See also

[mutexes](/library/mutex) · [atomics](/library/atomic) · [futures](/library/future) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
