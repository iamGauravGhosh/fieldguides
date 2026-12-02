# `<wchar.h>` — Wide characters

**Available since C95.** Wide-string utilities, wide-oriented streams, and restartable conversions. Available in C99 through the C95 amendment.

## Wide-array operations

```c [wide-text.c]
#include <stdio.h>
#include <wchar.h>

int main(void)
{
    wchar_t text[] = L"C fieldguide";
    const wchar_t *found = wcsstr(text, L"guide");
    printf("wide elements=%zu found=%d\n", wcslen(text), found != NULL);
    return 0;
}
```

Output: `wide elements=12 found=1`. This program uses byte-oriented stdout only; it does not mix `printf` and `wprintf` on the same oriented stream.

## Decode with explicit state

```c [decode.c]
#include <stdio.h>
#include <wchar.h>

int main(void)
{
    mbstate_t state = {0};
    const char *source = "ABC";
    wchar_t destination[8];
    size_t count = mbsrtowcs(destination, &source, 8, &state);
    if (count == (size_t)-1) return 1;
    printf("converted=%zu complete=%d\n", count, source == NULL);
    return 0;
}
```

Output: `converted=3 complete=1`. For nonbasic text, choose/check a locale before converting. Passing NULL as a conversion-state argument can select hidden shared state; explicit state makes independent streams easier to reason about.

## Wide is not automatically Unicode-safe

A wide string still needs encoding-aware handling. UTF-16 uses surrogate pairs, and even UTF-32 code points do not equal user-perceived characters. Locale-dependent case conversion and display width are separate issues. For robust Unicode normalization or grapheme segmentation, use a dedicated library outside ISO C.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `fwide` | C95 | Query or set stream orientation toward wide or byte I/O. |
| `fwprintf`, `wprintf`, `swprintf`, `vfwprintf`, `vwprintf`, `vswprintf` | C95 | Format wide output to a stream or a bounded wide array. |
| `fwscanf`, `wscanf`, `swscanf` | C95 | Scan formatted wide input from a stream or string. |
| `vfwscanf`, `vwscanf`, `vswscanf` | C99 | Scan formatted wide input using a va_list. |
| `fgetwc`, `getwc`, `getwchar` | C95 | Read one wide character. |
| `fputwc`, `putwc`, `putwchar` | C95 | Write one wide character. |
| `fgetws`, `fputws`, `ungetwc` | C95 | Read/write wide strings or push back a wide character. |
| `wcstod` | C95 | Convert an initial wide string to double. |
| `wcstol`, `wcstoul` | C95 | Convert wide strings to long or unsigned long. |
| `wcstof`, `wcstold`, `wcstoll`, `wcstoull` | C99 | Convert wide strings to additional floating or integer types. |
| `wcscpy`, `wcsncpy`, `wcscat`, `wcsncat` | C95 | Copy or append wide strings. |
| `wcscmp`, `wcsncmp`, `wcscoll`, `wcsxfrm` | C95 | Compare wide strings or transform locale collation keys. |
| `wcschr`, `wcsrchr`, `wcsstr`, `wcsspn`, `wcscspn`, `wcspbrk`, `wcslen` | C95 | Search wide strings and measure lengths or prefixes. |
| `wcstok` | C95 | Tokenize a writable wide string with caller-maintained state. |
| `wmemchr`, `wmemcmp`, `wmemcpy`, `wmemmove`, `wmemset` | C95 | Search, compare, copy, move, or fill fixed-count wide arrays. |
| `wcsftime` | C95 | Format broken-down time into a wide string. |
| `btowc`, `wctob` | C95 | Convert a single byte to/from a wide character in the initial conversion state. |
| `mbsinit`, `mbstate_t` | C95 | Represent and test restartable multibyte conversion state. |
| `mbrlen`, `mbrtowc`, `wcrtomb` | C95 | Restartable character-length, multibyte-to-wide, and wide-to-multibyte conversions. |
| `mbsrtowcs`, `wcsrtombs` | C95 | Restartable conversion of terminated multibyte/wide strings. |
| `wchar_t`, `wint_t`, `WEOF`, `WCHAR_MIN`, `WCHAR_MAX`, `size_t`, `NULL` | C95 | Wide-character types, sentinel, limits, and shared definitions. |

### `fwide` {#ref-fwide}

Query or set stream orientation toward wide or byte I/O. Returns positive for wide-oriented, negative for byte-oriented, zero for unoriented. A positive/negative mode attempts to orient an unoriented stream; zero only queries. Once oriented, do not mix byte and wide I/O except where the standard explicitly allows it.

### `fwprintf`, `wprintf`, `swprintf`, `vfwprintf`, `vwprintf`, `vswprintf` {#ref-fwprintf}

Format wide output to a stream or a bounded wide array. Return wide characters written excluding the terminator, or a negative value on error. Unlike snprintf, swprintf reports a negative value for insufficient capacity rather than a required-length count. v forms take va_list; use va_copy for additional traversals.

### `fwscanf`, `wscanf`, `swscanf` {#ref-fwscanf}

Scan formatted wide input from a stream or string. Return successful assignment count or EOF for input failure before the first conversion. Match destination types exactly and use field widths for strings. Numeric overflow remains a reason to prefer wcsto conversions.

### `vfwscanf`, `vwscanf`, `vswscanf` {#ref-vfwscanf}

Scan formatted wide input using a va_list. Use the same type, capacity, and assignment-count checks as the non-v versions. A va_list does not carry runtime argument type metadata.

### `fgetwc`, `getwc`, `getwchar` {#ref-fgetwc}

Read one wide character. Return wint_t or WEOF on end/error. Keep the result as wint_t before testing WEOF; conversion errors can also be reported. getwc can be a macro, so avoid a stream argument with side effects.

### `fputwc`, `putwc`, `putwchar` {#ref-fputwc}

Write one wide character. Return the written wide value or WEOF on error. The stream must have the proper wide orientation; output conversion follows the stream's locale/conversion rules.

### `fgetws`, `fputws`, `ungetwc` {#ref-fgetws}

Read/write wide strings or push back a wide character. fgetws takes capacity in wchar_t elements, keeps a newline when read, and returns destination or NULL. fputws returns a nonnegative value or EOF and adds no newline. ungetwc returns the pushed value or WEOF; only limited pushback is guaranteed.

### `wcstod` {#ref-wcstod}

Convert an initial wide string to double. Use end-pointer and errno checks just as with strtod. The active locale affects syntax; apply finite/domain checks for your application.

### `wcstol`, `wcstoul` {#ref-wcstol}

Convert wide strings to long or unsigned long, starting in C95. Validate digits, trailing input, ERANGE, and the application's range. As with strtoul, the unsigned conversion accepts a leading minus sign; reject it explicitly when inappropriate.

### `wcstof`, `wcstold`, `wcstoll`, `wcstoull` {#ref-wcstof}

Convert wide strings to additional floating or integer types. Validate digits, trailing input, ERANGE, and your narrower target range. Unsigned conversions accept a minus sign under the specified rules; reject it explicitly when the grammar requires nonnegative text.

### `wcscpy`, `wcsncpy`, `wcscat`, `wcsncat` {#ref-wcscpy}

Copy or append wide strings. Return the destination. Counts are wchar_t elements, not bytes. wcsncpy may omit termination and pads short sources; wcsncat's bound limits appended source characters, not the destination's total capacity. Require sufficient nonoverlapping storage.

### `wcscmp`, `wcsncmp`, `wcscoll`, `wcsxfrm` {#ref-wcscmp}

Compare wide strings or transform locale collation keys. Comparison results are negative/zero/positive. wcsxfrm returns the required transformed length excluding the terminator; a result >= capacity means the stored key is not a usable complete result. Collation depends on locale.

### `wcschr`, `wcsrchr`, `wcsstr`, `wcsspn`, `wcscspn`, `wcspbrk`, `wcslen` {#ref-wcschr}

Search wide strings and measure lengths or prefixes. Pointer-returning searches return a borrowed pointer or NULL; length/prefix functions return size_t counts of wchar_t elements, not bytes or graphemes. All string inputs require a reachable wide zero terminator.

### `wcstok` {#ref-wcstok}

Tokenize a writable wide string with caller-maintained state. Takes string, delimiter set, and wchar_t **state. Overwrites delimiters and skips empty fields. Its explicit state distinguishes it from byte strtok, but it still modifies input and is not a general CSV parser.

### `wmemchr`, `wmemcmp`, `wmemcpy`, `wmemmove`, `wmemset` {#ref-wmemchr}

Search, compare, copy, move, or fill fixed-count wide arrays. Counts are elements. wmemcpy requires nonoverlap; wmemmove permits overlap. wmemset assigns a wchar_t value, unlike byte memset. Arrays need not be terminated for these operations, but all accessed elements must be valid.

### `wcsftime` {#ref-wcsftime}

Format broken-down time into a wide string. Returns wide characters written excluding the terminator or zero when the result cannot be produced within the capacity. Locale affects names and formats; capacity is in wchar_t elements.

### `btowc`, `wctob` {#ref-btowc}

Convert a single byte to/from a wide character in the initial conversion state. btowc returns WEOF when not representable; wctob returns EOF. They do not decode arbitrary multibyte sequences one byte at a time.

### `mbsinit`, `mbstate_t` {#ref-mbsinit}

Represent and test restartable multibyte conversion state. A zero-initialized mbstate_t represents the initial state. mbsinit returns nonzero for an initial state (or a null state pointer). Keep separate state objects for independent streams.

### `mbrlen`, `mbrtowc`, `wcrtomb` {#ref-mbrlen}

Restartable character-length, multibyte-to-wide, and wide-to-multibyte conversions. mbrlen/mbrtowc return consumed byte counts, 0 for a null character, `(size_t)-1` for invalid encoding, or `(size_t)-2` for incomplete input. wcrtomb returns produced bytes or `(size_t)-1`. After invalid input, reset or otherwise recover state according to the documented policy.

### `mbsrtowcs`, `wcsrtombs` {#ref-mbsrtowcs}

Restartable conversion of terminated multibyte/wide strings. Return converted elements/bytes excluding the terminator, or `(size_t)-1` on invalid conversion. They update the source pointer, setting it to NULL after converting the terminator. With NULL destination they measure required storage under the specified rules; locale changes between measurement and conversion can invalidate assumptions.

### `wchar_t`, `wint_t`, `WEOF`, `WCHAR_MIN`, `WCHAR_MAX`, `size_t`, `NULL` {#ref-wchar-t}

Wide-character types, sentinel, limits, and shared definitions. wint_t can represent wide character values plus WEOF. wchar_t may be 16 or 32 bits (or another implementation choice); do not assume one wchar_t is one Unicode character.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
