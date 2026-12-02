# String streams and span streams

String streams read/write an owned string buffer. Span streams (C++23) use caller-supplied fixed storage.

## `<sstream>` {#header-sstream}

Include `#include <sstream>` directly when using its declarations. Introduced in C++98.

## `<spanstream>` {#header-spanstream}

Include `#include <spanstream>` directly when using its declarations. Introduced in C++23.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::istringstream` | Formatted input from a string buffer. |
| `std::ostringstream` | Formatted output accumulating an owned string. |
| `std::stringstream` | Combined input/output over an owned string buffer. |
| `std::ispanstream` | Read from borrowed contiguous character storage. |
| `std::ospanstream` | Write into borrowed fixed-capacity storage; overflow sets failure state. |
| `std::spanstream` | Combined I/O on borrowed span storage. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [sstream.cpp]
#include <cassert>
#include <sstream>
#include <string>
int main() {
    std::istringstream in{"Ada 36"};
    std::string name;
    int age = 0;
    in >> name >> age;
    assert(in);
    std::ostringstream out;
    out << name << ':' << age;
    assert(out.str() == "Ada:36");
}
```

## Use it another way

```cpp [spanstream.cpp]
// std: c++23
// requires: __cpp_lib_spanstream >= 202106L
#include <array>
#include <cassert>
#include <spanstream>
#include <string_view>
int main() {
    std::array<char, 32> buffer{};
    std::ospanstream out{std::span<char>{buffer}};
    out << "id=" << 42;
    assert(out);
    const auto written = out.span();
    assert((std::string_view{written.data(), written.size()} == "id=42"));
}
```

## Contracts, cost, and pitfalls

Calling str(new_text) replaces a string buffer but does not automatically clear previous error flags. Span streams do not grow and do not automatically append a C-style terminator. The buffer must outlive the span stream and all views of its output. A read loop must still test stream state. For strict, locale-independent numeric parsing, prefer from_chars.

## See also

[charconv](/library/charconv) · [streams](/library/iostream) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
