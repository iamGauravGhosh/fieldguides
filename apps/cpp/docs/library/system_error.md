# Error codes and system errors

Error codes carry a numeric value with a category that defines its meaning.

## `<system_error>` {#header-system_error}

Include `#include <system_error>` directly when using its declarations. Introduced in C++11.

## `<cerrno>` {#header-cerrno}

Include `#include <cerrno>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::error_code` | Value plus error_category, typically for operating-system/library errors. |
| `std::error_condition` | Portable condition used to compare category-specific failures. |
| `std::errc` | Portable enumeration including invalid_argument and result_out_of_range. |
| `std::make_error_code` | Construct an error code from supported error enumerations. |
| `std::system_error` | Exception carrying an error_code and explanatory text. |
| `errno` | Macro accessing error state; inspect only after an operation documented to signal failure through errno. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [error-code.cpp]
#include <cassert>
#include <system_error>
int main() {
    const auto error = std::make_error_code(std::errc::invalid_argument);
    assert(error && error == std::errc::invalid_argument);
    const std::error_code success;
    assert(!success);
}
```

## Use it another way

```cpp [system-error.cpp]
#include <cassert>
#include <system_error>
int main() {
    try {
        throw std::system_error(std::make_error_code(std::errc::permission_denied), "open");
    } catch (const std::system_error& error) {
        assert(error.code() == std::errc::permission_denied);
    }
}
```

## Contracts, cost, and pitfalls

An error_code’s integer alone is not enough: categories give it meaning. Human-readable message text can vary by OS and locale; branch on codes/conditions, not strings. Successful operations do not generally reset errno. Set errno to zero before a call only when its documented contract requires that to distinguish errors. Do not use a global errno snapshot as a general error transport between asynchronous tasks.

## See also

[filesystem](/library/filesystem) · [expected](/library/expected) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
