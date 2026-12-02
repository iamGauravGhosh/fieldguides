# C interoperability and low-level facilities

C compatibility facilities support existing APIs, low-level operations, and maintenance. Prefer owning C++ types for new application code.

## `<cassert>` {#header-cassert}

Include `#include <cassert>` directly when using its declarations. Introduced in C++98.

## `<cctype>` {#header-cctype}

Include `#include <cctype>` directly when using its declarations. Introduced in C++98.

## `<cfenv>` {#header-cfenv}

Include `#include <cfenv>` directly when using its declarations. Introduced in C++11.

## `<cinttypes>` {#header-cinttypes}

Include `#include <cinttypes>` directly when using its declarations. Introduced in C++11.

## `<csetjmp>` {#header-csetjmp}

Include `#include <csetjmp>` directly when using its declarations. Introduced in C++98.

## `<csignal>` {#header-csignal}

Include `#include <csignal>` directly when using its declarations. Introduced in C++98.

## `<cstdarg>` {#header-cstdarg}

Include `#include <cstdarg>` directly when using its declarations. Introduced in C++98.

## `<cstdio>` {#header-cstdio}

Include `#include <cstdio>` directly when using its declarations. Introduced in C++98.

## `<cstdlib>` {#header-cstdlib}

Include `#include <cstdlib>` directly when using its declarations. Introduced in C++98.

## `<cstring>` {#header-cstring}

Include `#include <cstring>` directly when using its declarations. Introduced in C++98.

## `<ctime>` {#header-ctime}

Include `#include <ctime>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `assert` | Macro checking an assumption; disabled when NDEBUG is defined before inclusion. |
| `std::isdigit / std::tolower` | Character classification/conversion: pass EOF or an unsigned-char value. |
| `std::memcpy` | Copy bytes between non-overlapping ranges; object lifetime/type requirements apply. |
| `std::memmove` | Copy bytes allowing overlap; does not make arbitrary class objects safely copyable. |
| `std::strlen` | Count bytes before the first zero; pointer must address a terminated string. |
| `std::fopen / std::fclose` | Open/close a C FILE handle; every success needs an owner/cleanup plan. |
| `std::snprintf` | Bounded formatting with variadic type requirements; return is required character count excluding terminator. |
| `std::strtol` | Parse an integer with end-pointer/range checks; unlike from_chars, follows C-locale rules. |
| `std::malloc / std::free` | Acquire/release raw storage; no ordinary C++ constructor/destructor pairing. |
| `std::time / std::localtime` | Legacy calendar time; localtime may return shared internal storage. |
| `std::feclearexcept` | Manage floating exception flags when the implementation/environment supports meaningful access. |
| `va_start / va_arg / va_end` | C variadic argument access; types must match promotions and the call contract. |
| `setjmp / longjmp` | Nonlocal C control transfer; bypassing required C++ destruction can produce undefined behavior. |
| `std::signal` | Install restricted signal handlers; most C++ library calls are not permitted inside them. |
| `PRId64` | Portable printf format macro from cinttypes for an exact-width integer when available. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [cctype.cpp]
#include <cassert>
#include <cctype>
#include <string>
int main() {
    std::string text = "a7";
    for (char& c : text) c = static_cast<char>(std::toupper(static_cast<unsigned char>(c)));
    assert(text == "A7");
    assert(std::isdigit(static_cast<unsigned char>(text[1])) != 0);
}
```

## Use it another way

```cpp [c-file-owner.cpp]
#include <cstdio>
#include <memory>
int main() {
    const auto close_file = [](std::FILE* file) { (void)std::fclose(file); };
    using File = std::unique_ptr<std::FILE, decltype(close_file)>;
    File file{std::tmpfile(), close_file};
    if (!file) return 1;
    if (std::fputs("temporary data\n", file.get()) == EOF) return 1;
    // Explicit release/close lets us inspect the close result.
    return std::fclose(file.release()) == 0 ? 0 : 1;
}
```

## Contracts, cost, and pitfalls

Use `<cname>` headers and std:: names in C++ code; macros remain macros. Never memcpy a std::string as a way of copying its value. Never free a new-allocated object or delete malloc storage. Variadic format/type mismatches can be undefined behavior. Do not perform streams, allocation, locks, or other arbitrary library work in signal handlers. Use extern "C" declarations for C language linkage across an actual C ABI; it does not make C++ classes interoperable. Use chrono for new time code and typed callables/templates instead of C-style ellipses.

## See also

[C headers](/library/c-headers) · [RAII](/learn/ownership) · [locale](/library/locale) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
