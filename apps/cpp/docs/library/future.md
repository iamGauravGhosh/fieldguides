# Futures, promises, and asynchronous tasks

A future receives one eventual result or exception from a shared state.

## `<future>` {#header-future}

Include `#include <future>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::async` | Launch a callable according to an execution policy, returning a future. |
| `std::launch::async` | Require asynchronous execution rather than allowing deferred evaluation. |
| `std::future<T>` | Move-only handle; get() waits and consumes its result. |
| `std::shared_future<T>` | Copyable handle supporting repeated observation of a shared result. |
| `std::promise<T>` | Producer side for setting a value or exception once. |
| `std::packaged_task` | Callable wrapper that stores its result/exception in an associated shared state. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [async.cpp]
#include <cassert>
#include <future>
int main() {
    auto result = std::async(std::launch::async, [](int n) { return n * n; }, 6);
    assert(result.get() == 36);
    assert(!result.valid());
}
```

## Use it another way

```cpp [promise.cpp]
#include <cassert>
#include <future>
#include <thread>
#include <utility>
int main() {
    std::promise<int> promise;
    auto result = promise.get_future();
    std::jthread producer{[promise = std::move(promise)]() mutable { promise.set_value(42); }};
    assert(result.get() == 42);
}
```

## Contracts, cost, and pitfalls

Default async policy may defer work until waiting. Discarding an async future can block in its destructor and unintentionally serialize calls. get() rethrows producer exceptions and normally can be called once on future. If a promise is destroyed without a result, its consumer observes broken_promise. These facilities do not automatically provide cancellation or a bounded thread pool. Never let asynchronous callables borrow expired local objects.

## See also

[threads](/library/thread) · [exceptions](/language/exceptions) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
