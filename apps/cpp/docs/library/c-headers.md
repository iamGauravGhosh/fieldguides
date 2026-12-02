# C .h interoperability headers

C++23 specifies additional headers for interoperating with C interfaces. They are distinct from the 107 headers in the main index.

## Inventory

| Header | C++ guidance |
| --- | --- |
| `<assert.h>` | Interoperability spelling; prefer `<cassert>` and qualified std:: names in C++ code. |
| `<complex.h>` | Includes complex; use std::complex. |
| `<ctype.h>` | Interoperability spelling; prefer `<cctype>` and qualified std:: names in C++ code. |
| `<errno.h>` | Interoperability spelling; prefer `<cerrno>` and qualified std:: names in C++ code. |
| `<fenv.h>` | Interoperability spelling; prefer `<cfenv>` and qualified std:: names in C++ code. |
| `<float.h>` | Interoperability spelling; prefer `<cfloat>` and qualified std:: names in C++ code. |
| `<inttypes.h>` | Interoperability spelling; prefer `<cinttypes>` and qualified std:: names in C++ code. |
| `<iso646.h>` | Empty in C++; alternative operator words are language keywords. |
| `<limits.h>` | Interoperability spelling; prefer `<climits>` and qualified std:: names in C++ code. |
| `<locale.h>` | Interoperability spelling; prefer `<clocale>` and qualified std:: names in C++ code. |
| `<math.h>` | Interoperability spelling; prefer `<cmath>` and qualified std:: names in C++ code. |
| `<setjmp.h>` | Interoperability spelling; prefer `<csetjmp>` and qualified std:: names in C++ code. |
| `<signal.h>` | Interoperability spelling; prefer `<csignal>` and qualified std:: names in C++ code. |
| `<stdalign.h>` | Compatibility definitions; alignas is a keyword, not a macro. |
| `<stdarg.h>` | Interoperability spelling; prefer `<cstdarg>` and qualified std:: names in C++ code. |
| `<stdatomic.h>` | C++23 interoperability atomic header; prefer atomic for ordinary C++. |
| `<stdbool.h>` | Compatibility definitions; bool/true/false are keywords. |
| `<stddef.h>` | Interoperability spelling; prefer `<cstddef>` and qualified std:: names in C++ code. |
| `<stdint.h>` | Interoperability spelling; prefer `<cstdint>` and qualified std:: names in C++ code. |
| `<stdio.h>` | Interoperability spelling; prefer `<cstdio>` and qualified std:: names in C++ code. |
| `<stdlib.h>` | Interoperability spelling; prefer `<cstdlib>` and qualified std:: names in C++ code. |
| `<string.h>` | Interoperability spelling; prefer `<cstring>` and qualified std:: names in C++ code. |
| `<tgmath.h>` | Includes cmath and complex; C++ uses overloaded math functions. |
| `<time.h>` | Interoperability spelling; prefer `<ctime>` and qualified std:: names in C++ code. |
| `<uchar.h>` | Interoperability spelling; prefer `<cuchar>` and qualified std:: names in C++ code. |
| `<wchar.h>` | Interoperability spelling; prefer `<cwchar>` and qualified std:: names in C++ code. |
| `<wctype.h>` | Interoperability spelling; prefer `<cwctype>` and qualified std:: names in C++ code. |

The cname forms guarantee the corresponding non-macro names in std; .h forms generally guarantee their C-style names in the global namespace, subject to specified exceptions. Do not rely on incidental names appearing in both namespaces. Use the .h form when maintaining source intended to also compile as C; otherwise prefer the C++ forms.

## C language linkage

```cpp
// A header shared with C — illustrative declaration
#include <stddef.h>
#ifdef __cplusplus
extern "C" {
#endif
void process_values(const int* values, size_t count);
#ifdef __cplusplus
}
#endif
```

This changes language linkage of the function declaration. It does not allow std::string, exceptions, or class object layouts to cross an arbitrary C ABI. Define error and ownership conventions explicitly at that boundary.

C-only headers such as threads.h, stdnoreturn.h, and the C23 headers stdbit.h/stdckdint.h are not part of this C++23 header inventory. Old cname wrappers ccomplex/ciso646/cstdalign/cstdbool/ctgmath were removed in C++20. See the [C++23 interoperability specification](https://timsong-cpp.github.io/cppwp/n4950/support.c.headers) and [C compatibility guide](/library/c-compatibility).
