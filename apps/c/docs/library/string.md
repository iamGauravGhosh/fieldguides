# `<string.h>` — Strings & memory

**Available since C90.** Manipulate zero-terminated byte strings and bounded raw byte regions. These are different kinds of input.

## Copy with a capacity check

```c [copy-text.c]
#include <stdio.h>
#include <string.h>

int main(void)
{
    const char *source = "hello";
    char destination[16];
    size_t length = strlen(source);
    if (length >= sizeof destination) return 1;
    memcpy(destination, source, length + 1);
    puts(destination);
    return 0;
}
```

Output: `hello`. Copying `length + 1` includes the terminator. The source and destination are separate regions here, so `memcpy` is appropriate.

## Move overlapping elements

```c [move-text.c]
#include <stdio.h>
#include <string.h>

int main(void)
{
    char text[] = "ABCDE";
    memmove(text + 1, text, 4);
    puts(text);
    return 0;
}
```

Output: `AABCD`. The original terminator at index 5 remains. Using `memcpy` for the same overlapping copy would have undefined behavior.

## Find and trim a delimiter

```c [split-once.c]
#include <stdio.h>
#include <string.h>

int main(void)
{
    char line[] = "name=Ada\n";
    line[strcspn(line, "\r\n")] = '\0';
    char *equals = strchr(line, '=');
    if (!equals) return 1;
    *equals = '\0';
    printf("key=%s value=%s\n", line, equals + 1);
    return 0;
}
```

Output: `key=name value=Ada`. The pointers borrow `line`'s storage; they become invalid when that array's lifetime ends.

## Common declarations

Include the header rather than writing these declarations yourself. Parameter names below explain their roles; they do not change the ABI. `restrict` expresses an access/aliasing contract, not a bounds check.

```c
size_t strlen(const char *text);
void *memcpy(void *restrict destination, const void *restrict source, size_t bytes);
void *memmove(void *destination, const void *source, size_t bytes);
void *memset(void *destination, int byte, size_t bytes);
int memcmp(const void *left, const void *right, size_t bytes);
int strcmp(const char *left, const char *right);
char *strchr(const char *text, int byte);
char *strstr(const char *text, const char *needle);
size_t strcspn(const char *text, const char *reject);
char *strtok(char *restrict text, const char *restrict delimiters);
```

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `memcpy`, `memmove` | C90 | Copy exactly n bytes between valid regions. |
| `memset` | C90 | Set n bytes to one unsigned-char value. |
| `memcmp`, `memchr` | C90 | Compare bytes or find the first matching byte. |
| `strlen` | C90 | Count bytes before the first terminating zero. |
| `strcpy`, `strcat` | C90 | Copy a terminated string or append one to another. |
| `strncpy`, `strncat` | C90 | Copy up to n source characters, or append up to n characters. |
| `strcmp`, `strncmp` | C90 | Lexicographically compare strings or at most n characters. |
| `strchr`, `strrchr`, `strstr` | C90 | Locate a character, the last occurrence, or a substring. |
| `strspn`, `strcspn`, `strpbrk` | C90 | Find a prefix made of accepted/rejected characters, or the first accepted character. |
| `strtok` | C90 | Split a writable string into delimiter-separated tokens. |
| `strcoll`, `strxfrm` | C90 | Compare or transform strings using the current locale's collation order. |
| `strerror` | C90 | Get a message for an error number. |
| `memccpy` | C23 | Copy bytes up to a chosen byte or a maximum count. |
| `strdup`, `strndup` | C23 | Allocate a copy of a string or its bounded prefix. |
| `memset_explicit` | C23 | Fill bytes with an operation intended to remain observable for erasure. |
| `size_t`, `NULL` | C90 | Size type and null-pointer macro. |

### `memcpy`, `memmove` {#ref-memcpy}

Copy exactly n bytes between valid regions. Both return the destination. `memcpy` requires nonoverlapping regions; `memmove` supports overlap as if through temporary storage. Neither stops at a zero byte or adds a string terminator. In C99, do not pass invalid/null pointers even for a zero byte count.

### `memset` {#ref-memset}

Set n bytes to one unsigned-char value. Returns the destination. This is byte filling, not typed assignment: setting bytes to 1 does not generally initialize an int array to ones. Optimizers can remove dead stores; this is not a guaranteed secret-erasure operation.

### `memcmp`, `memchr` {#ref-memcmp}

Compare bytes or find the first matching byte. `memcmp` returns negative/zero/positive according to the first differing unsigned bytes, not necessarily -1/0/1. `memchr` returns a pointer to a matching byte or NULL. Padding makes memcmp inappropriate for general struct value comparison.

### `strlen` {#ref-strlen}

Count bytes before the first terminating zero. Returns size_t; does not include the terminator. The input must be a valid terminated string; it cannot safely discover the length of an arbitrary unterminated buffer. Multibyte characters can count as several bytes.

### `strcpy`, `strcat` {#ref-strcpy}

Copy a terminated string or append one to another. Return the destination. The caller must provide enough space, including the final terminator, and regions must not overlap. These functions cannot know the destination capacity. Prefer a checked copy or bounded formatting for unknown lengths.

### `strncpy`, `strncat` {#ref-strncpy}

Copy up to n source characters, or append up to n characters. `strncpy` pads to n bytes if the source is short, and does not terminate if the source length is >= n. `strncat` always appends a terminator, but n is the source-character limit, not destination capacity. These are not drop-in safe replacements for strcpy/strcat.

### `strcmp`, `strncmp` {#ref-strcmp}

Lexicographically compare strings or at most n characters. Return negative/zero/positive based on unsigned character values; they are not boolean equality functions. `strcmp(a,b)==0` means equal. `strncmp` stops at a zero or n characters; equal prefixes need not mean equal strings.

### `strchr`, `strrchr`, `strstr` {#ref-strchr}

Locate a character, the last occurrence, or a substring. Return a pointer into the original string or NULL. Searching for '\0' with strchr/strrchr finds the terminator; an empty substring matches at the start. Do not modify a string literal through the returned pointer.

### `strspn`, `strcspn`, `strpbrk` {#ref-strspn}

Find a prefix made of accepted/rejected characters, or the first accepted character. `strspn`/`strcspn` return prefix lengths; `strpbrk` returns a matching pointer or NULL. The second argument is a set of byte values, not a regular expression or substring.

### `strtok` {#ref-strtok}

Split a writable string into delimiter-separated tokens. Returns token pointers or NULL, overwrites delimiters with zeros, skips repeated delimiters, and keeps hidden state. Pass the buffer first and NULL for subsequent tokens. It loses empty fields and cannot safely interleave independent parses; write an explicit scanner if those matter. `strtok_r` is POSIX, not C99.

### `strcoll`, `strxfrm` {#ref-strcoll}

Compare or transform strings using the current locale's collation order. `strcoll` returns negative/zero/positive. `strxfrm` returns the required transformed length excluding the terminator; if it is >= capacity the stored contents are not usable as a completed transformed string. Locale changes affect ordering.

### `strerror` {#ref-strerror}

Get a message for an error number. Returns implementation-managed storage; do not free or modify it. The text can change with locale or later calls and is not a stable machine-readable error code.

### `memccpy` {#ref-memccpy}

Copy bytes up to a chosen byte or a maximum count. Returns the position just after the copied matching byte, or NULL if none was found. Source/destination must not overlap. POSIX implementations supplied it before C23, but that does not make it portable C99.

### `strdup`, `strndup` {#ref-strdup}

Allocate a copy of a string or its bounded prefix. Return an owned allocation or NULL. `strndup` adds a terminator even if no terminator appears in the first n source bytes. Release with free. These are standard only from C23, although common POSIX libraries provide them in earlier modes with the right feature tests.

### `memset_explicit` {#ref-memset-explicit}

Fill bytes with an operation intended to remain observable for erasure. Returns the destination. Useful when ordinary memset could be optimized away; it does not erase other copies of data or undo earlier leaks. Check library availability.

### `size_t`, `NULL` {#ref-size-t}

Size type and null-pointer macro. Capacity arguments count bytes for raw-memory functions and characters/bytes as individually specified for string functions. A pointer alone never tells these functions the allocation size.

## Portability and best practices

All string functions here work in bytes, not Unicode grapheme clusters. Optional Annex K `_s` functions are outside this portable glibc-oriented baseline. A smaller n does not automatically make a string function safe: understand exactly what n bounds.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)


## Tokenize a writable string

```c [tokens.c]
#include <stdio.h>
#include <string.h>

int main(void)
{
    char text[] = "red,,green,blue";
    for (char *token = strtok(text, ","); token != NULL; token = strtok(NULL, ",")) {
        puts(token);
    }
    return 0;
}
```

Output is red, green, blue on separate lines. The empty field disappears: strtok treats consecutive delimiters as one separating region. Do not use it for formats where an empty field carries information. It changes text and maintains shared parsing state.
