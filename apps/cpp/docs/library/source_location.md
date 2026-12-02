# Source locations and stack traces

Diagnostic facilities capture where a call occurred and, where supported, the active call stack.

## `<source_location>` {#header-source_location}

Include `#include <source_location>` directly when using its declarations. Introduced in C++20.

## `<stacktrace>` {#header-stacktrace}

Include `#include <stacktrace>` directly when using its declarations. Introduced in C++23.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::source_location` | File, line, column, and function information. |
| `source_location::current` | Capture the invocation location; default arguments preserve the caller location. |
| `std::stacktrace` | Owning representation of stack frames, with implementation-dependent availability/detail. |
| `stacktrace::current` | Capture current stack, optionally skipping/limiting frames. |
| `std::stacktrace_entry` | One stack frame; symbol/file information may be unavailable. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [location.cpp]
#include <cassert>
#include <source_location>
unsigned caller_line(std::source_location where = std::source_location::current()) {
    return where.line();
}
int main() { assert(caller_line() > 0); }
```

## Use it another way

```cpp [stacktrace.cpp]
// std: c++23
// requires: __cpp_lib_stacktrace >= 202011L
#include <iostream>
#include <stacktrace>
int main() { std::cout << std::stacktrace::current() << '\n'; }
```

## Contracts, cost, and pitfalls

File/function spellings and stack trace details are implementation-dependent; avoid asserting exact strings or frame counts. GNU stacktrace may require an extra library such as -lstdc++exp depending on the installed release. Syntax checking cannot validate that link dependency. Capturing diagnostics can allocate and expose paths, so choose what to include in user-facing logs. Source location is cheaper when only a call site is needed.

## See also

[tooling](/gcc/tooling) · [exceptions](/library/exception) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
