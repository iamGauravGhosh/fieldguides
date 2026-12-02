# Atomic operations and the memory model

Atomics avoid data races on individual atomic objects and can establish ordering between threads.

## `<atomic>` {#header-atomic}

Include `#include <atomic>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::atomic<T>` | Atomic value for supported types; not necessarily lock-free. |
| `atomic::load / atomic::store` | Read/write with a specified memory order; default sequential consistency. |
| `atomic::fetch_add` | Atomic arithmetic returning the previous value for supported specializations. |
| `atomic::compare_exchange_weak` | Conditional update that can fail spuriously; usually used in a retry loop. |
| `atomic::compare_exchange_strong` | Conditional update without spurious failure; updates expected on failure. |
| `std::atomic_ref` | Atomic access to an existing suitably aligned object with strict lifetime/access requirements. |
| `atomic::wait` | Wait while the atomic value equals the supplied value; notify_one/all wake waiters. |
| `std::atomic_flag` | Atomic flag guaranteed lock-free; useful for low-level synchronization primitives. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [atomic-counter.cpp]
#include <atomic>
#include <cassert>
#include <thread>
int main() {
    std::atomic<int> count{0};
    auto work = [&] { for (int i = 0; i < 100; ++i) count.fetch_add(1, std::memory_order_relaxed); };
    std::jthread a{work}, b{work};
    a.join(); b.join();
    assert(count.load() == 200);
}
```

## Use it another way

```cpp [publication.cpp]
#include <atomic>
#include <cassert>
#include <thread>
int main() {
    int data = 0;
    std::atomic<bool> ready{false};
    std::jthread writer{[&] {
        data = 42;
        ready.store(true, std::memory_order_release);
        ready.notify_one();
    }};
    ready.wait(false, std::memory_order_acquire);
    assert(data == 42);
}
```

## Contracts, cost, and pitfalls

Relaxed ordering protects the atomic object only; it does not publish unrelated data. A release store observed by an acquire operation can establish synchronization, as in the second example. Multi-step invariants often need a mutex even when individual fields are atomic. volatile is not a substitute. Compare-exchange failure ordering cannot be release or acq_rel and must satisfy its other restrictions. Start with sequential consistency unless a proven protocol justifies weaker orders. Lock-free does not imply wait-free.

## See also

[mutexes](/library/mutex) · [undefined behavior](/learn/undefined-behavior) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
