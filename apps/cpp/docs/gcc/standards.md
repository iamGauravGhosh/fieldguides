# Choose a C++ edition with g++

GNU g++ is the C++ driver in GCC. It selects C++ compilation and links the C++ standard library automatically.

## Use explicit modes

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic -g main.cpp -o app
```

| Mode | Intent |
| --- | --- |
| `-std=c++17` | Portable C++17 syntax and library visibility |
| `-std=c++20` | Teaching baseline for this guide |
| `-std=c++23` | C++23 mode; individual features can still be missing |
| `-std=gnu++20` | C++20 plus GNU dialect extensions |

Do not depend on a compiler’s default edition. Older GCC versions may use `c++2b` as the provisional name for C++23. C++26 preview option spellings and feature completeness vary with GCC release; consult its manual.

## Language support and library support differ

The front end implements grammar and language rules; libstdc++ implements standard headers and types. Check [GNU language status](https://gcc.gnu.org/projects/cxx-status.html) and [libstdc++ implementation status](https://gcc.gnu.org/onlinedocs/libstdc++/manual/status.html) separately. The current online manual may describe development versions, so use the release-specific documentation when deciding a project minimum.

```cpp [support-probe.cpp]
#include <iostream>
#include <version>
int main() {
    std::cout << "language=" << __cplusplus << '\n';
#ifdef __GLIBCXX__
    std::cout << "libstdc++ date=" << __GLIBCXX__ << '\n';
#endif
#ifdef __cpp_lib_format
    std::cout << "format=" << __cpp_lib_format << '\n';
#endif
}
```

Use library feature-test macros, not the __GLIBCXX__ date, to enable individual facilities. For example expected needs `__cpp_lib_expected >= 202202L`; its monadic operations need `>= 202211L`.

## Additional linking requirements

Use `-pthread` for threaded examples during compilation and linking. Stacktrace and some printing implementations can need extra GNU support libraries; parallel algorithms can need a backend such as TBB. These depend on release/installation. A syntax check does not prove a program links. [Modules](/language/modules) have a separate interface-artifact workflow.

See [dialect options](https://gcc.gnu.org/onlinedocs/gcc/C_002b_002b-Dialect-Options.html), [feature detection](/library/version), and [warnings](/gcc/tooling).
