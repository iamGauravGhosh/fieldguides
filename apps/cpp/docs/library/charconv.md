# Parse and format numbers with charconv

Character conversion functions operate on explicit byte ranges without allocation or locale-dependent syntax.

## `<charconv>` {#header-charconv}

Include `#include <charconv>` directly when using its declarations. Introduced in C++17.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::from_chars` | Parse [first,last) into a number, returning {ptr,ec}; does not skip whitespace. |
| `std::to_chars` | Format into [first,last), returning {ptr,ec}; does not append a zero terminator. |
| `std::chars_format` | Floating conversion styles: general, scientific, fixed, and hex. |
| `std::from_chars_result` | ptr points to the first unparsed byte; ec indicates invalid input or range failure. |
| `std::to_chars_result` | ptr ends the written range on success; check ec before reading the result. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [from-chars.cpp]
#include <cassert>
#include <charconv>
#include <string_view>
#include <system_error>
int main() {
    const std::string_view input = "42";
    int value = 0;
    const auto [end, error] = std::from_chars(input.data(), input.data() + input.size(), value);
    assert(error == std::errc{} && end == input.data() + input.size());
    assert(value == 42);
}
```

## Use it another way

```cpp [to-chars.cpp]
#include <array>
#include <cassert>
#include <charconv>
#include <string_view>
#include <system_error>
int main() {
    std::array<char, 32> buffer{};
    const auto [end, error] = std::to_chars(buffer.data(), buffer.data() + buffer.size(), 255, 16);
    assert(error == std::errc{});
    assert((std::string_view{buffer.data(), static_cast<std::size_t>(end - buffer.data())} == "ff"));
}
```

## Contracts, cost, and pitfalls

Success does not mean the whole input was consumed: check ptr == last for strict parsing. Integral from_chars does not accept a leading plus, skip whitespace, or consume a 0x prefix for base 16. On invalid input or out-of-range values, inspect ec rather than trusting the destination. These APIs do not throw and do not allocate. Floating overload availability/behavior should be checked for older libstdc++ installations.

## See also

[parse-number recipe](/recipes/parse-number) · [system errors](/library/system_error) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
