# `<uchar.h>` — Unicode conversions

**Available since C11.** Convert between locale-dependent multibyte sequences and UTF-16/UTF-32 code units using explicit conversion state.

::: warning Beyond C99
Select the stated C version and check your implementation. This header is not part of ISO C99.
:::

## Decode a basic character — C11

```c [unicode-unit.c]
/* std: c11 */
#include <inttypes.h>
#include <stdio.h>
#include <uchar.h>
#include <wchar.h>

int main(void)
{
    mbstate_t state = {0};
    char32_t unit;
    size_t used = mbrtoc32(&unit, "A", 1, &state);
    if (used == (size_t)-1 || used == (size_t)-2 || used == (size_t)-3) return 1;
    printf("bytes=%zu unit=%" PRIuLEAST32 "\n", used, unit);
    return 0;
}
```

On an ASCII-compatible GCC target this prints `bytes=1 unit=65`. For nonbasic characters, call `setlocale` intentionally and handle its failure. Never assume that the current locale is UTF-8 merely because your source file is UTF-8.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `char16_t`, `char32_t` | C11 | Integer typedefs for 16-bit/32-bit character code units. |
| `mbrtoc16`, `mbrtoc32` | C11 | Decode multibyte input into UTF-16/32 units using mbstate_t. |
| `c16rtomb`, `c32rtomb` | C11 | Encode a UTF-16/32 code unit into multibyte output. |
| `char8_t`, `mbrtoc8`, `c8rtomb` | C23 | UTF-8 code-unit type and restartable conversion facilities. |

### `char16_t`, `char32_t` {#ref-char16-t}

Integer typedefs for 16-bit/32-bit character code units. These are code-unit types, not a promise that one element equals one user-visible character. UTF-16 can need a surrogate pair; combining sequences can span several code points.

### `mbrtoc16`, `mbrtoc32` {#ref-mbrtoc16}

Decode multibyte input into UTF-16/32 units using mbstate_t. Return consumed bytes on ordinary success, 0 for a null character, `(size_t)-1` for invalid encoding, `(size_t)-2` for incomplete input, and `(size_t)-3` when an additional output unit is produced without consuming new input. Handle the documented cases for the selected function and implementation; do not treat every large size_t as a count.

### `c16rtomb`, `c32rtomb` {#ref-c16rtomb}

Encode a UTF-16/32 code unit into multibyte output. Return the byte count or `(size_t)-1` for an encoding error. A UTF-16 leading surrogate can defer output until the next unit. Provide enough output storage (MB_CUR_MAX) and keep separate state for independent streams.

### `char8_t`, `mbrtoc8`, `c8rtomb` {#ref-char8-t}

UTF-8 code-unit type and restartable conversion facilities. C23 library support is required. Code-unit conversions still depend on the current multibyte locale; they are not a general grapheme-segmentation API.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
