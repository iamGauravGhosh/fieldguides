# Coroutines

A coroutine can suspend and later resume without losing its local state. Suspension is a language mechanism, not an automatic thread.

## Three keywords

- `co_await expression` interacts with an awaiter to decide whether/how to suspend and resume.
- `co_yield expression` passes a value through the promise’s yield_value machinery.
- `co_return` completes through the promise’s return_value or return_void machinery.

The return type defines a `promise_type` (directly or through coroutine_traits). The compiler creates a frame holding required state. Initial/final suspension, exception handling, ownership, and scheduling belong to the chosen abstraction.

## A synchronous sequence

```cpp [coroutine-sequence.cpp]
// std: c++23
// requires: __cpp_lib_generator >= 202207L
#include <cassert>
#include <generator>
std::generator<int> inclusive(int first, int last) {
    for (int value = first; value <= last; ++value) co_yield value;
}
int main() {
    int sum = 0;
    for (int n : inclusive(1, 3)) sum += n;
    assert(sum == 6);
}
```

The caller pulls one value at a time. No worker thread is started. This example assumes small bounds; a loop reaching the maximum signed integer needs a different termination pattern to avoid overflow.

## A C++20 alternative

```cpp [eager-sequence.cpp]
#include <cassert>
#include <vector>
std::vector<int> inclusive(int first, int last) {
    std::vector<int> result;
    for (int value = first; value <= last; ++value) result.push_back(value);
    return result;
}
int main() { assert((inclusive(1, 3) == std::vector<int>{1, 2, 3})); }
```

The vector computes and owns every result immediately. The generator computes lazily and can avoid storing all values. A callback or range view is another option for simple pipelines.

## Pitfalls

References, spans, and reference captures stored in coroutine state can outlive their original owners. A capturing coroutine lambda can be especially subtle because its closure and coroutine frame have different lifetimes. A raw coroutine_handle is not an owner; resuming after final suspension or destroying twice is invalid. Use a tested abstraction rather than inventing an asynchronous task type as a first project. Standard C++20 does not supply a general async task runtime.

See [coroutine library](/library/coroutine), [ranges](/library/ranges), and [ownership](/learn/ownership).
