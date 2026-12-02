# Stream formatting

Manipulators control the formatting state used by stream insertions and extractions.

## `<iomanip>` {#header-iomanip}

Include `#include <iomanip>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::setw` | Set field width for the next formatted operation that uses and resets it. |
| `std::setfill` | Set the persistent padding character. |
| `std::setprecision` | Set significant digits by default, or digits after decimal with fixed. |
| `std::fixed / std::scientific` | Select floating-point formatting style. |
| `std::boolalpha` | Use true/false instead of 1/0 for bool formatting/parsing. |
| `std::quoted` | Insert/extract quoted strings with escape handling. |
| `std::get_time / std::put_time` | Parse/format std::tm using locale-aware format strings. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [format-state.cpp]
#include <cassert>
#include <iomanip>
#include <sstream>
int main() {
    std::ostringstream out;
    out << std::setfill('0') << std::setw(4) << 42 << ' ';
    out << std::fixed << std::setprecision(2) << 3.5;
    assert(out.str() == "0042 3.50");
}
```

## Use it another way

```cpp [quoted.cpp]
#include <cassert>
#include <iomanip>
#include <sstream>
#include <string>
int main() {
    std::ostringstream out;
    out << std::quoted("Ada Lovelace");
    std::istringstream in{out.str()};
    std::string name;
    in >> std::quoted(name);
    assert(in);
    assert(name == "Ada Lovelace");
}
```

## Contracts, cost, and pitfalls

Stream formatting state is sticky except for width in the usual formatted cases. Restore flags/precision/fill when writing reusable formatting functions. setprecision alone is not a decimal-place setting; fixed changes its meaning. Locale affects numeric punctuation. quoted is not a full CSV parser: it does not implement every CSV rule. Prefer format for local, non-sticky formatting where supported.

## See also

[format](/library/format) · [locale](/library/locale) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
