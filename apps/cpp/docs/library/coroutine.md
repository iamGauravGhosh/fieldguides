# Coroutine handles and generators

Coroutine support exposes suspended execution state. A C++23 generator packages a coroutine as a sequence.

## `<coroutine>` {#header-coroutine}

Include `#include <coroutine>` directly when using its declarations. Introduced in C++20.

## `<generator>` {#header-generator}

Include `#include <generator>` directly when using its declarations. Introduced in C++23.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::coroutine_handle` | Non-owning handle to a coroutine frame; resume/destroy require valid states. |
| `std::coroutine_traits` | Find the promise type associated with a coroutine return type. |
| `std::suspend_always` | Awaitable that always suspends. |
| `std::suspend_never` | Awaitable that never suspends. |
| `std::generator` | Owning synchronous sequence coroutine using co_yield; not an asynchronous task abstraction. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [coroutine-awaiters.cpp]
#include <cassert>
#include <coroutine>
int main() {
    const std::suspend_always pause;
    const std::suspend_never proceed;
    assert(!pause.await_ready());
    assert(proceed.await_ready());
}
```

## Use it another way

```cpp [generator.cpp]
// std: c++23
// requires: __cpp_lib_generator >= 202207L
#include <cassert>
#include <generator>
std::generator<int> numbers() {
    co_yield 1;
    co_yield 2;
    co_yield 3;
}
int main() {
    int total = 0;
    for (int n : numbers()) total += n;
    assert(total == 6);
}
```

## Contracts, cost, and pitfalls

A coroutine is not automatically concurrent and does not create a thread. A raw coroutine_handle does not release its frame on destruction. Owning return types need careful move/destruction rules. Never resume a finished coroutine or destroy an already destroyed frame. References and captures must survive every suspension. Generator is synchronous and generally single-pass; values/references yielded can have limited lifetimes. Read the language guide before designing a custom coroutine abstraction.

## See also

[coroutines](/language/coroutines) · [threads](/library/thread) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
