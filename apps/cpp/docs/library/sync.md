# Synchronized output, latches, barriers, and semaphores

Synchronization tools express coordinated phases, permits, and non-interleaved stream output.

## `<syncstream>` {#header-syncstream}

Include `#include <syncstream>` directly when using its declarations. Introduced in C++20.

## `<latch>` {#header-latch}

Include `#include <latch>` directly when using its declarations. Introduced in C++20.

## `<barrier>` {#header-barrier}

Include `#include <barrier>` directly when using its declarations. Introduced in C++20.

## `<semaphore>` {#header-semaphore}

Include `#include <semaphore>` directly when using its declarations. Introduced in C++20.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::osyncstream` | Buffer output and emit it as a coordinated chunk to a wrapped stream. |
| `std::latch` | One-shot countdown synchronization; wait until count reaches zero. |
| `std::barrier` | Reusable phase synchronization with optional completion function. |
| `std::counting_semaphore` | Bounded permit count; acquire waits and release returns permits. |
| `std::binary_semaphore` | Semaphore with at least one supported permit; unlike a mutex, release need not be by the acquiring thread. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [latch.cpp]
#include <cassert>
#include <latch>
#include <thread>
int main() {
    std::latch ready{1};
    int result = 0;
    std::jthread worker{[&] { result = 42; ready.count_down(); }};
    ready.wait();
    assert(result == 42);
}
```

## Use it another way

```cpp [semaphore-output.cpp]
#include <cassert>
#include <iostream>
#include <semaphore>
#include <syncstream>
int main() {
    std::binary_semaphore permit{1};
    permit.acquire();
    std::osyncstream{std::cout} << "One complete message\n";
    permit.release();
    permit.acquire(); // the permit returned above is available
    permit.release();
}
```

Expected output:

```text
One complete message
```

## Contracts, cost, and pitfalls

Latches cannot be reset; barriers repeat phases. Count down only within the allowed count. Releasing beyond a semaphore’s supported maximum violates its contract; try_acquire may fail spuriously. Coordinated output is safe against interleaving when all competing writers participate through synchronized buffers, not arbitrary direct writes. Ensure tasks finish before destroying synchronization objects. Completion functions and barrier participation have strict requirements; a missing participant can deadlock a phase.

## See also

[mutexes](/library/mutex) · [threads](/library/thread) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
