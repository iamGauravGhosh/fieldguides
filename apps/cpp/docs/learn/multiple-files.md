# Programs with multiple files

Separate interfaces from implementations as a project grows. This complete project demonstrates declarations, translation units, and linking.

## Project layout

```text
stats/
  include/stats.hpp
  src/stats.cpp
  src/main.cpp
  Makefile
```

A header declares the shared interface. A source file defines the function once. Each `.cpp` is compiled separately, then a linker combines the object files into an executable. Never include a `.cpp` file as a substitute for linking it.

## The public interface

```cpp [stats.hpp]
#ifndef FIELDGUIDE_STATS_HPP
#define FIELDGUIDE_STATS_HPP
#include <span>
namespace fieldguide {
    int total(std::span<const int> values);
}
#endif
```

```cpp [stats.cpp]
#include "stats.hpp"
namespace fieldguide {
    int total(std::span<const int> values) {
        int result = 0;
        for (int value : values) result += value;
        return result;
    }
}
```

```cpp [main.cpp]
#include "stats.hpp"
#include <array>
#include <iostream>
int main() {
    const std::array values{10, 20, 30};
    std::cout << "Total: " << fieldguide::total(values) << '\n';
}
```

The header guard makes repeated inclusion safe. The header includes span itself, rather than depending on the includer to provide it. The implementation includes its own public header first so signature mismatches are caught. The sample uses small values; its sum must fit in int.

## Compile and link

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic -Iinclude -c src/stats.cpp -o stats.o
g++ -std=c++20 -Wall -Wextra -Wpedantic -Iinclude -c src/main.cpp -o main.o
g++ main.o stats.o -o stats-demo
./stats-demo
```

Expected output:

```text
Total: 60
```

An undefined-reference linker error often means a definition is missing from the link, or the definition’s signature differs. A multiple-definition error often means a non-inline definition was placed in a header or a source was linked twice. Templates and inline functions normally need visible header definitions. Keep build artifacts out of version control.

The packaged example is in `apps/cpp/examples/stats`. The [GNU Make guide](/gcc/makefiles) automates dependency tracking. Repository checks only syntax-check locally; execution and production builds are CI-only.
