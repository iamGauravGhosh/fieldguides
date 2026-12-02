# Choose a C version

**This site defaults to C99.** Always choose a dialect explicitly so a GCC upgrade does not silently change your program's language. The standard describes the language and library; GCC and your system library implement different parts of that promise.

## The editions at a glance

| Edition | GCC mode | Main changes to know |
| --- | --- | --- |
| C90 / C89 | `-std=c90` | The original standardized foundation: functions, pointers, structs, and the classic library. C89 and C90 are technically equivalent publications. |
| C95 | `-std=iso9899:199409` | Amendment adding wide/multibyte library facilities, digraphs, and version identification. |
| **C99** | **`-std=c99`** | Mixed declarations, `//` comments, `for` declarations, designated initializers, compound literals, VLAs, `restrict`, `inline`, `_Bool`, `long long`, complex math, and major library additions. |
| C11 | `-std=c11` | Memory model, atomics, threads, `_Generic`, alignment, static assertions, anonymous structs/unions, UTF conversion types, and removal of `gets`. Several facilities are optional. |
| C17 / C18 | `-std=c17` | Corrections rather than a new set of major language features. GCC applies these corrections in C11 mode as well. |
| C23 | `-std=c23` | New keywords and attributes, `typeof`, inferred `auto`, `nullptr`, bit-precise integers, checked arithmetic, bit utilities, and substantial library/preprocessor changes. Published in 2024. |

See [GCC language standards](https://gcc.gnu.org/onlinedocs/gcc/Standards.html) and the [feature support table](https://gcc.gnu.org/projects/c-status.html). GCC 15 changed its default C dialect to `gnu23`; older installations can default to earlier GNU dialects. An explicit flag avoids guessing.

## ISO versus GNU dialects

```sh
# Your default for this reference
gcc -std=c99 -Wall -Wextra -Wpedantic program.c -o program

# Explicit extension-dependent C99 code
gcc -std=gnu99 -Wall -Wextra program.c -o program

# A later standard, selected deliberately
gcc -std=c11 -Wall -Wextra -Wpedantic program.c -o program
```

`gnu99` combines C99 with GNU extensions. `-std=c99` plus pedantic diagnostics helps identify nonportable syntax, but no option proves that a program is fully defined or portable. C source should normally use `.c` and `gcc`; `g++` compiles a different language.

## Discover the selected standard

```c [version.c]
#include <stdio.h>

int main(void)
{
#ifdef __STDC_VERSION__
    printf("__STDC_VERSION__=%ld\n", (long)__STDC_VERSION__);
#else
    puts("No __STDC_VERSION__ macro (for example C90)");
#endif
    return 0;
}
```

| Mode | Macro value |
| --- | --- |
| C90 | Not defined by the original standard |
| C95 | `199409L` |
| C99 | `199901L` |
| C11 | `201112L` |
| C17 | `201710L` |
| C23 | `202311L` |

The macro identifies language mode, **not completeness of your C library**. GCC does not ship glibc as part of the compiler.

## Availability and optional features

- In C11/C17, `__STDC_NO_ATOMICS__`, `__STDC_NO_THREADS__`, `__STDC_NO_COMPLEX__`, and `__STDC_NO_VLA__` identify certain unsupported optional features when defined as 1. In C23, the VLA optionality distinction changes: automatic-storage VLAs may be unsupported while variably modified types still have required support.
- Exact-width integers such as `uint32_t` are conditional on suitable representations.
- Annex K bounds-checking `_s` functions are optional. glibc does not implement them as the default solution for safer C.
- Freestanding environments (kernels, some embedded targets) have a smaller required library than ordinary hosted applications. These examples assume hosted C unless stated otherwise.
- `_POSIX_C_SOURCE` and `_GNU_SOURCE` expose platform APIs in supporting libraries. They do not select the ISO language version. Define them before any system header, preferably consistently through project flags.

## A C99 migration checklist

Keep `-std=c99` in your project configuration. Turn on warnings, avoid unmarked GNU syntax, and test the library/compiler combinations you support. Adopt a C11/C23 feature only when its portability benefits outweigh the need to require a newer toolchain. Prefer wrappers with explicit contracts when supporting several versions.
