# Exception classes and propagation

The standard exception hierarchy provides common failure types and tools for carrying exceptions across boundaries.

## `<exception>` {#header-exception}

Include `#include <exception>` directly when using its declarations. Introduced in C++98.

## `<stdexcept>` {#header-stdexcept}

Include `#include <stdexcept>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::exception` | Base interface with virtual what() diagnostic text. |
| `std::logic_error` | Base for contract/design error categories such as invalid_argument and out_of_range. |
| `std::runtime_error` | Base for runtime failure categories such as overflow_error. |
| `std::exception_ptr` | Copyable handle retaining an exception object. |
| `std::current_exception` | Capture the currently handled exception. |
| `std::rethrow_exception` | Throw a retained exception through an exception_ptr. |
| `std::terminate` | End execution when exception handling cannot continue; a terminate handler must not return. |
| `std::uncaught_exceptions` | Count exceptions currently propagating on the current thread. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [stdexcept.cpp]
#include <cassert>
#include <stdexcept>
#include <string>
int main() {
    try { throw std::out_of_range("index"); }
    catch (const std::exception& error) { assert(std::string{error.what()} == "index"); }
}
```

## Use it another way

```cpp [exception-ptr.cpp]
#include <cassert>
#include <exception>
#include <stdexcept>
int main() {
    std::exception_ptr saved;
    try { throw std::runtime_error("worker failed"); }
    catch (...) { saved = std::current_exception(); }
    assert(saved);
    try { std::rethrow_exception(saved); }
    catch (const std::runtime_error&) { return 0; }
    return 1;
}
```

## Contracts, cost, and pitfalls

Catch by const reference to avoid slicing. what() returns borrowed diagnostic storage, not a stable machine-readable code; keep the exception alive while using it. Rethrow with bare throw; inside a handler to preserve the original dynamic exception type. Do not let destructors emit failures during unwinding. logic_error vs runtime_error is a category convention, not an enforcement mechanism.

## See also

[language exceptions](/language/exceptions) · [system_error](/library/system_error) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
