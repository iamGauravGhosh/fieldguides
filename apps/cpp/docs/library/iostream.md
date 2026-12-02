# Streams: console input and output

Streams separate formatted input/output from the buffer that transports characters.

## `<iostream>` {#header-iostream}

Include `#include <iostream>` directly when using its declarations. Introduced in C++98.

## `<istream>` {#header-istream}

Include `#include <istream>` directly when using its declarations. Introduced in C++98.

## `<ostream>` {#header-ostream}

Include `#include <ostream>` directly when using its declarations. Introduced in C++98.

## `<ios>` {#header-ios}

Include `#include <ios>` directly when using its declarations. Introduced in C++98.

## `<iosfwd>` {#header-iosfwd}

Include `#include <iosfwd>` directly when using its declarations. Introduced in C++98.

## `<streambuf>` {#header-streambuf}

Include `#include <streambuf>` directly when using its declarations. Introduced in C++98.

## Operations at a glance

| Name | Input, result, and use |
| --- | --- |
| `std::cin` | Standard input stream; test its state after extraction. |
| `std::cout / std::cerr` | Standard output and error streams; cerr is normally unit-buffered. |
| `std::getline` | Read through a delimiter, discarding it; string overload is declared in string. |
| `std::basic_istream` | Input extraction, read(), gcount(), and stream-state operations. |
| `std::basic_ostream` | Output insertion, write(), put(), and flush(). |
| `std::ios_base` | Formatting flags, open modes, and stream state definitions. |
| `std::streambuf` | Buffer abstraction for custom stream transport; not ordinary application parsing. |
| `std::ws` | Consume leading whitespace; useful before getline after formatted extraction. |

The table describes common forms; overload-specific requirements still apply.

## Start with this

```cpp [stream-parse.cpp]
#include <cassert>
#include <sstream>
#include <string>
int main() {
    std::istringstream in{"42 Ada Lovelace\n"};
    int id = 0;
    std::string name;
    if (in >> id && std::getline(in >> std::ws, name)) {
        assert(id == 42 && name == "Ada Lovelace");
    } else {
        assert(false);
    }
}
```

## Use it another way

```cpp [stream-state.cpp]
#include <cassert>
#include <sstream>
int main() {
    std::istringstream in{"10 20 bad"};
    int value = 0, total = 0;
    while (in >> value) total += value;
    assert(total == 30 && in.fail() && !in.eof());
}
```

## Contracts, cost, and pitfalls

Loop on the read operation, not while(!eof()). EOF is discovered by attempting input. After failure, clear() resets flags but does not remove offending input; you may also need ignore(). operator>> for string reads one whitespace-delimited word; getline reads a line. Streams normally report failure through flags unless exceptions() enables throwing. iosfwd supplies declarations only; include the defining header when using stream operations. Avoid std::endl unless a flush is intended. Custom stream buffers require careful ownership and virtual-interface handling.

## See also

[file streams](/library/fstream) · [string streams](/library/sstream) · [formatting](/library/iomanip) · [Header index](/library/) · [How to read these pages](/learn/reading-docs)
