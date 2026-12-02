# `<limits.h>` — Integer limits

**Available since C90.** Discover the implementation's integer ranges and byte width instead of guessing them.

## Check before a signed addition

```c [checked-add.c]
#include <limits.h>
#include <stdio.h>

static int add_int(int a, int b, int *result)
{
    if ((b > 0 && a > INT_MAX - b) || (b < 0 && a < INT_MIN - b)) return 0;
    *result = a + b;
    return 1;
}

int main(void)
{
    int result;
    if (add_int(20, 22, &result)) printf("%d\n", result);
    printf("overflow rejected=%d\n", !add_int(INT_MAX, 1, &result));
    return 0;
}
```

Output: `42` then `overflow rejected=1`. Checking the sum after performing signed overflow is too late. C23 offers [checked arithmetic](./stdckdint); GCC offers [overflow builtins](../gcc/extensions) for C99 extension code.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `CHAR_BIT`, `CHAR_MIN`, `CHAR_MAX`, `SCHAR_MIN`, `SCHAR_MAX`, `UCHAR_MAX` | C90 | Byte width and character-type limits. |
| `SHRT_MIN`, `SHRT_MAX`, `USHRT_MAX`, `INT_MIN`, `INT_MAX`, `UINT_MAX`, `LONG_MIN`, `LONG_MAX`, `ULONG_MAX`, `MB_LEN_MAX` | C90 | Minimum/maximum integer values and the maximum multibyte-character byte length across supported locales. |
| `LLONG_MIN`, `LLONG_MAX`, `ULLONG_MAX` | C99 | Limits of long long and unsigned long long. |

### `CHAR_BIT`, `CHAR_MIN`, `CHAR_MAX`, `SCHAR_MIN`, `SCHAR_MAX`, `UCHAR_MAX` {#ref-char-bit}

Byte width and character-type limits. CHAR_MIN/CHAR_MAX follow whether plain char is signed on the target. CHAR_BIT is at least 8; sizeof(char) is always 1 C byte.

### `SHRT_MIN`, `SHRT_MAX`, `USHRT_MAX`, `INT_MIN`, `INT_MAX`, `UINT_MAX`, `LONG_MIN`, `LONG_MAX`, `ULONG_MAX`, `MB_LEN_MAX` {#ref-shrt-min}

Minimum/maximum integer values and the maximum multibyte-character byte length across supported locales. Do not infer arithmetic ranges from sizeof alone. MB_LEN_MAX is an implementation maximum, unlike MB_CUR_MAX which depends on the active locale.

### `LLONG_MIN`, `LLONG_MAX`, `ULLONG_MAX` {#ref-llong-min}

Limits of long long and unsigned long long. At least 64 value bits are available in unsigned long long. Exact sizes and ranges remain implementation properties.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
