# Typed formatting and printing

Formatting creates text from typed arguments and local format specifications. Printing writes formatted text directly.

## `<format>` {#header-format}

Include `#include <format>` directly when using its declarations. Introduced in C++20.

## `<print>` {#header-print}

Include `#include <print>` directly when using its declarations. Introduced in C++23.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::format` | Return an owning string using a checked format string and typed arguments. |
| `std::format_to` | Write through an output iterator; the destination must accept the output. |
| `std::format_to_n` | Limit written characters and report full formatted size. |
| `std::vformat` | Use a runtime format string with a suitable format-argument store. |
| `std::formatter` | Customization interface for formatting user types. |
| `std::print` | Write formatted output; overloads target stdout or FILE*. |
| `std::println` | Write formatted output followed by a newline. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [format.cpp]
// requires: __cpp_lib_format >= 201907L
#include <cassert>
#include <format>
int main() {
    const auto text = std::format("{} scored {:04}", "Ada", 42);
    assert(text == "Ada scored 0042");
    assert(std::format("{:.2f}", 3.5) == "3.50");
}
```

## Use it another way

```cpp [print.cpp]
// std: c++23
// requires: __cpp_lib_print >= 202207L
#include <print>
int main() {
    std::println("{} + {} = {}", 2, 3, 5);
}
```

Expected output:

```text
2 + 3 = 5
```

## Contracts, cost, and pitfalls

Unlike stream manipulators, formatting choices are local to one call. Newer libstdc++ availability must be checked separately from -std=. Older GNU libraries may require an additional printing link dependency; follow the installed release manual. Formatting can allocate and can throw format_error for invalid runtime format strings; I/O failures can throw system_error. Do not pass untrusted text as a format string when it should be a value: use format("{}", text). to_n counts characters written, not a terminating zero. Use streams as the widely available fallback.

## See also

[iomanip](/library/iomanip) · [g++ standards](/gcc/standards) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
