# Headers and preprocessing

Preprocessing handles includes and conditional source before the compiler checks C++ types.

## How it works

`#include` inserts header content. Guards using `#ifndef`, `#define`, and `#endif` prevent repeated declarations. `#if`, `#ifdef`, `#elif`, and `#else` select source; `#undef` removes a macro. `#error` rejects a configuration; `#line` changes reported positions; `#pragma` is implementation-specific. `#` stringizes a macro argument and `##` joins tokens. C++23 adds `#elifdef`, `#elifndef`, and `#warning`.

## Try it

```cpp [feature-test.cpp]
#include <cassert>
#include <version>
#if !defined(__cpp_lib_span) || __cpp_lib_span < 202002L
#error This example needs C++20 span support
#endif
#include <span>
int main() {
    int data[]{1, 2};
    const std::span<const int> values{data};
    assert(values.size() == 2);
}
```

A library feature macro from `<version>` is more precise than assuming a compiler release supplies every feature in an edition.

## Another way to use it

```cpp [source-location.cpp]
#include <cassert>
#include <source_location>
constexpr auto location = std::source_location::current();
int main() {
    assert(location.line() > 0);
    assert(location.file_name()[0] != '\0');
}
```

## Best practices and pitfalls

Prefer constexpr values and templates to function-like macros: macros ignore types and can evaluate arguments multiple times. `__FILE__`, `__LINE__`, `__DATE__`, and `__TIME__` describe translation context. `__has_include` checks header availability, not every feature inside it. See [version](/library/version) and [multiple files](/learn/multiple-files).

## Continue learning

[Learning path](/learn/) · [Language index](/language/symbols) · [Standard library](/library/)

Language rules: [C++23 working draft](https://timsong-cpp.github.io/cppwp/n4950/).
