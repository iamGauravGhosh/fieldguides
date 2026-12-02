# std::expected: a value or an error

Expected returns either a success value or a typed explanation of failure.

## `<expected>` {#header-expected}

Include `#include <expected>` directly when using its declarations. Introduced in C++23.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::expected<T,E>` | Own either T or E; expected<void,E> represents success without a value. |
| `std::unexpected<E>` | Explicitly construct the error alternative. |
| `expected::has_value` | Whether success is active; operator bool has the same meaning. |
| `expected::value` | Return success or throw bad_expected_access carrying the error. |
| `expected::error` | Access E; requires an active error. |
| `expected::and_then` | Chain success-returning expected operations; the monadic additions need __cpp_lib_expected >= 202211L. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [expected.cpp]
// std: c++23
// requires: __cpp_lib_expected >= 202202L
#include <cassert>
#include <expected>
#include <string>
std::expected<int, std::string> half(int value) {
    if (value % 2 != 0) return std::unexpected(std::string{"not even"});
    return value / 2;
}
int main() {
    const auto good = half(8);
    assert(good && *good == 4);
    const auto bad = half(3);
    assert(!bad && bad.error() == "not even");
}
```

## Use it another way

```cpp [expected-void.cpp]
// std: c++23
// requires: __cpp_lib_expected >= 202202L
#include <cassert>
#include <expected>
enum class Error { negative };
std::expected<void, Error> validate(int value) {
    if (value < 0) return std::unexpected(Error::negative);
    return {};
}
int main() {
    const auto result = validate(-1);
    assert(!result && result.error() == Error::negative);
}
```

## Contracts, cost, and pitfalls

Inspect the state before dereferencing success or accessing error. Expected owns its active alternative and normally needs no separate allocation beyond that alternative’s needs. It does not prevent exceptions from allocations or T/E operations. Use error types callers can act on. Do not reduce every failure to an unstructured string in a large API. Optional means absence; expected conveys a reason.

## See also

[optional](/library/optional) · [exceptions](/language/exceptions) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
