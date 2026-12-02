# `<stdlib.h>` — Allocation & utilities

**Available since C90.** Allocate storage, convert numbers, sort data, generate simple pseudo-random values, and manage program termination.

## Parse a whole decimal number

```c [parse.c]
#include <errno.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    const char *text = "123";
    char *end;
    errno = 0;
    long value = strtol(text, &end, 10);
    if (end == text || *end != '\0' || errno == ERANGE ||
        value < INT_MIN || value > INT_MAX) {
        fputs("Not a valid int\n", stderr);
        return EXIT_FAILURE;
    }
    printf("%d\n", (int)value);
    return EXIT_SUCCESS;
}
```

Output: `123`. This policy permits leading whitespace and signs because `strtol` does. Reject those explicitly if your input grammar forbids them. An input ending in a newline needs newline handling before the whole-string check.

## Grow storage without losing the old allocation

```c [resize.c]
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    size_t count = 4;
    int *items = malloc(count * sizeof *items);
    if (!items) return EXIT_FAILURE;
    for (size_t i = 0; i < count; ++i) items[i] = (int)i;
    size_t next = 8;
    if (next > SIZE_MAX / sizeof *items) { free(items); return EXIT_FAILURE; }
    int *grown = realloc(items, next * sizeof *items);
    if (!grown) { free(items); return EXIT_FAILURE; }
    items = grown;
    for (size_t i = count; i < next; ++i) items[i] = (int)i;
    printf("%d\n", items[next - 1]);
    free(items);
    return EXIT_SUCCESS;
}
```

Output: `7`. Newly added storage is uninitialized. A successful resize invalidates old pointers into the allocation. The [sorting recipe](../recipes/sort-records) demonstrates `qsort` and `bsearch`.

## Common declarations

Include the header rather than writing these declarations yourself. Parameter names below explain their roles; they do not change the ABI. `restrict` expresses an access/aliasing contract, not a bounds check.

```c
void *malloc(size_t bytes);
void *calloc(size_t count, size_t element_size);
void *realloc(void *old, size_t bytes);
void free(void *allocation);
long strtol(const char *restrict text, char **restrict end, int base);
double strtod(const char *restrict text, char **restrict end);
void qsort(void *base, size_t count, size_t element_size,
           int (*compare)(const void *, const void *));
void *bsearch(const void *key, const void *base, size_t count, size_t element_size,
              int (*compare)(const void *, const void *));
```

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `malloc`, `calloc`, `realloc`, `free` | C90 | Allocate, resize, and release dynamic storage. |
| `aligned_alloc` | C11 | Allocate storage with a requested supported alignment. |
| `strtol`, `strtoul`, `strtoll`, `strtoull` | C90 | Convert an initial text sequence to an integer (`ll` versions are C99). |
| `strtod`, `strtof`, `strtold` | C90 | Convert an initial text sequence to floating point (`strtof`/`strtold` are C99). |
| `atoi`, `atol`, `atoll`, `atof` | C90 | Convenience numeric conversion (`atoll` is C99). |
| `qsort`, `bsearch` | C90 | Sort an array or search a sorted array using a comparison callback. |
| `abs`, `labs`, `llabs` | C90 | Compute integer absolute value (`llabs` is C99). |
| `div`, `ldiv`, `lldiv`, `div_t`, `ldiv_t`, `lldiv_t` | C90 | Obtain integer quotient and remainder together (`lldiv`/`lldiv_t` are C99). |
| `rand`, `srand`, `RAND_MAX` | C90 | Generate and seed a basic pseudo-random sequence. |
| `exit`, `atexit`, `EXIT_SUCCESS`, `EXIT_FAILURE` | C90 | Finish normally and register termination callbacks. |
| `abort` | C90 | Request abnormal termination. |
| `_Exit` | C99 | Terminate without normal exit callbacks. |
| `quick_exit`, `at_quick_exit` | C11 | Terminate using a separate quick-exit callback list. |
| `getenv`, `system` | C90 | Read an environment value or invoke the host command processor. |
| `mblen`, `mbtowc`, `wctomb`, `mbstowcs`, `wcstombs`, `MB_CUR_MAX` | C90 | Legacy multibyte/wide conversions and the active locale's maximum character length. |
| `free_sized`, `free_aligned_sized` | C23 | Deallocate storage when its allocation size/alignment is known. |
| `size_t`, `wchar_t`, `NULL` | C90 | Shared size, wide-character, and null-pointer definitions. |

### `malloc`, `calloc`, `realloc`, `free` {#ref-malloc}

Allocate, resize, and release dynamic storage. `malloc` gives uninitialized storage; `calloc` allocates an array and zeroes its bits. `realloc` may move storage; on failure it returns NULL and leaves the old allocation intact. `free(NULL)` does nothing; freeing any other non-owned/already-freed pointer is undefined behavior. Avoid size-zero allocations and reallocations; handle zero explicitly.

### `aligned_alloc` {#ref-aligned-alloc}

Allocate storage with a requested supported alignment. Size must be an integral multiple of alignment; other alignment constraints are implementation-dependent. Returns allocated storage or NULL. Release with `free`. It is not ISO C99; do not assume ordinary `malloc` supports arbitrary extended alignment.

### `strtol`, `strtoul`, `strtoll`, `strtoull` {#ref-strtol}

Convert an initial text sequence to an integer (`ll` versions are C99). Set errno to 0 first, then inspect ERANGE, the end pointer, and your own target range. No digits means the end pointer equals the input. Base 0 recognizes prefixes; use base 10 for ordinary decimal user input. Unsigned functions accept a leading minus sign, so reject it yourself when negative text is invalid.

### `strtod`, `strtof`, `strtold` {#ref-strtod}

Convert an initial text sequence to floating point (`strtof`/`strtold` are C99). Use the end pointer to detect no conversion or trailing junk and errno/ERANGE for range errors. Locale affects the radix character. Values such as infinity and NaN may be accepted; apply `isfinite` if your domain requires finite values.

### `atoi`, `atol`, `atoll`, `atof` {#ref-atoi}

Convenience numeric conversion (`atoll` is C99). They offer no useful end-pointer/error reporting, and out-of-range conversions have undefined behavior. Prefer the strto family whenever input is not fully controlled.

### `qsort`, `bsearch` {#ref-qsort}

Sort an array or search a sorted array using a comparison callback. `qsort` returns nothing and is not guaranteed stable. `bsearch` returns a matching element pointer or NULL; with duplicates the chosen match is unspecified. The comparator must implement a consistent order and return negative/zero/positive. Avoid `return a-b` for integers because subtraction can overflow.

### `abs`, `labs`, `llabs` {#ref-abs}

Compute integer absolute value (`llabs` is C99). Return a nonnegative result when representable. Negating the most negative value is not representable in common signed types and causes undefined behavior here. Validate before calling.

### `div`, `ldiv`, `lldiv`, `div_t`, `ldiv_t`, `lldiv_t` {#ref-div}

Obtain integer quotient and remainder together (`lldiv`/`lldiv_t` are C99). Return a struct with `quot` and `rem`. Division by zero and an unrepresentable quotient are undefined behavior. In C99, quotient truncates toward zero and remainder follows the numerator's sign when nonzero.

### `rand`, `srand`, `RAND_MAX` {#ref-rand}

Generate and seed a basic pseudo-random sequence. `rand` returns an int in [0, RAND_MAX]; `srand` sets the seed. The sequence and quality are implementation-dependent. These functions are unsuitable for security, and `rand() % n` generally introduces modulo bias.

### `exit`, `atexit`, `EXIT_SUCCESS`, `EXIT_FAILURE` {#ref-exit}

Finish normally and register termination callbacks. `exit` does not return; it calls registered functions in reverse registration order and flushes/closes streams. `atexit` returns zero on registration success. Prefer returning errors from library functions; let the program's outer layer decide to exit.

### `abort` {#ref-abort}

Request abnormal termination. Does not return. Raises SIGABRT; stream flushing/closing is implementation-dependent. It is not a normal error-handling substitute.

### `_Exit` {#ref-immediate-exit}

Terminate without normal exit callbacks. Does not return. Whether open streams are flushed/closed is implementation-defined in ISO C. It skips `atexit` handlers.

### `quick_exit`, `at_quick_exit` {#ref-quick-exit}

Terminate using a separate quick-exit callback list. `at_quick_exit` returns zero on successful registration. `quick_exit` does not return and calls only its own registered handlers before `_Exit`. Neither function belongs to C99.

### `getenv`, `system` {#ref-getenv}

Read an environment value or invoke the host command processor. `getenv` returns borrowed storage or NULL; do not modify or free it, and later environment calls can invalidate it. `system(NULL)` tests for a command processor; other return values need implementation-specific interpretation. Never construct shell commands by inserting untrusted input.

### `mblen`, `mbtowc`, `wctomb`, `mbstowcs`, `wcstombs`, `MB_CUR_MAX` {#ref-mblen}

Legacy multibyte/wide conversions and the active locale's maximum character length. Length/character functions report invalid input with -1; bulk functions use `(size_t)-1`. Their hidden conversion state complicates reuse and concurrency. Prefer restartable functions in `<wchar.h>` for explicit state management. Counts may exclude a terminator; check each capacity contract.

### `free_sized`, `free_aligned_sized` {#ref-free-sized}

Deallocate storage when its allocation size/alignment is known. The supplied size/alignment must match the allocation contract; a guess is not a performance hint. Keep ordinary `free` when you do not have the exact values. Availability depends on the C library.

### `size_t`, `wchar_t`, `NULL` {#ref-size-t}

Shared size, wide-character, and null-pointer definitions. These also appear in other standard headers. `wchar_t` is an integer type, not a guarantee that one value represents every Unicode character on every platform.

## Portability and best practices

Use a single clear owner for allocations. Check `count * sizeof element` for overflow before `malloc`; glibc calloc detects multiplication overflow, and its failure still needs checking. `getline`, `reallocarray`, `setenv`, and `random` are not ISO C99 APIs.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)


## Quotient and remainder as one result

```c [division.c]
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    div_t parts = div(-17, 5);
    printf("quotient=%d remainder=%d\n", parts.quot, parts.rem);
    srand(1);
    printf("sample in range=%d\n", rand() >= 0);
    return 0;
}
```

Output starts `quotient=-3 remainder=-2`; the second line is `sample in range=1`. A fixed seed repeats a sequence on the same implementation, but the sequence is not portable between libraries. This is a simulation/testing tool, not a security random source.
