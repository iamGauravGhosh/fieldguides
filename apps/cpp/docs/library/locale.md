# Locales and legacy text conversion

Locales supply cultural formatting/classification rules. Encoding conversion is a separate problem with important limitations.

## `<locale>` {#header-locale}

Include `#include <locale>` directly when using its declarations. Introduced in C++98.

## `<clocale>` {#header-clocale}

Include `#include <clocale>` directly when using its declarations. Introduced in C++98.

## `<codecvt>` {#header-codecvt}

Include `#include <codecvt>` directly when using its declarations. Introduced in C++11.

## `<cwchar>` {#header-cwchar}

Include `#include <cwchar>` directly when using its declarations. Introduced in C++98.

## `<cwctype>` {#header-cwctype}

Include `#include <cwctype>` directly when using its declarations. Introduced in C++98.

## `<cuchar>` {#header-cuchar}

Include `#include <cuchar>` directly when using its declarations. Introduced in C++11.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::locale` | Collection of facets; the classic locale provides stable baseline behavior. |
| `std::use_facet` | Access a facet from a locale, throwing bad_cast if unavailable. |
| `std::ctype` | Locale facet for classification and case conversion. |
| `std::num_get / std::num_put` | Locale-sensitive numeric parsing and formatting facets. |
| `std::setlocale` | Change/query the C locale; global effects require caution. |
| `std::mbrtowc` | Stateful multibyte-to-wide conversion using the current C locale. |
| `std::mbrtoc16` | Stateful multibyte-to-UTF-16 conversion; result codes need careful handling. |
| `std::codecvt_utf8` | Legacy conversion facet, deprecated since C++17; avoid in new designs. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [classic-locale.cpp]
#include <cassert>
#include <locale>
#include <sstream>
int main() {
    std::ostringstream out;
    out.imbue(std::locale::classic());
    out << 3.5;
    assert(out.str() == "3.5");
}
```

## Use it another way

```cpp [ctype-facet.cpp]
#include <cassert>
#include <locale>
int main() {
    const auto locale = std::locale::classic();
    const auto& facet = std::use_facet<std::ctype<char>>(locale);
    assert(facet.toupper('a') == 'A');
    assert(facet.is(std::ctype_base::digit, '7'));
}
```

## Contracts, cost, and pitfalls

Named locale availability is OS-dependent and construction can throw runtime_error. Prefer explicit per-stream locales over global changes. wchar_t has platform-dependent width and encoding; it is not a universal Unicode character type. cctype functions require EOF or an unsigned-char-representable value. The deprecated codecvt convenience facets are included for maintenance, not recommended for new Unicode code. Use an actively maintained Unicode library for normalization, grapheme boundaries, or robust conversion.

## See also

[string](/library/string) · [C interoperability](/library/c-compatibility) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
