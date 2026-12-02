# Detect library features

The version header exposes library feature-test macros for precise availability checks.

## `<version>` {#header-version}

Include `#include <version>` directly when using its declarations. Introduced in C++20.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `__cplusplus` | Language edition value: 202002L for C++20 and 202302L for C++23. |
| `__cpp_lib_span` | At least 202002L for the original C++20 span facility. |
| `__cpp_lib_expected` | At least 202202L for expected; 202211L adds monadic operations. |
| `__cpp_lib_print` | At least 202207L for the original printing facility. |
| `__has_include` | Preprocessor operator for testing whether a header can be included; not proof of full implementation. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [library-version.cpp]
#include <cassert>
#include <version>
int main() {
    static_assert(__cplusplus >= 202002L);
#ifdef __cpp_lib_span
    assert(__cpp_lib_span >= 202002L);
#endif
}
```

## Use it another way

```cpp [conditional-feature.cpp]
#include <version>
#if defined(__cpp_lib_expected) && __cpp_lib_expected >= 202202L
#include <expected>
using Result = std::expected<int, int>;
#else
#include <variant>
struct Error { int code; };
using Result = std::variant<int, Error>;
#endif
int main() { [[maybe_unused]] Result result{42}; }
```

## Contracts, cost, and pitfalls

Language macros and library macros answer different questions. Always use a numeric threshold, since a macro’s value can identify a later revision of the same facility. Older modes/headers may intentionally omit macros. Do not infer support from __GNUC__ alone; a compiler can be paired with a different library. Keep fallback semantics explicit and do not silently substitute a different public API in production just because a header is missing.

## See also

[standards](/gcc/standards) · [preprocessor](/language/preprocessor) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
