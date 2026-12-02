# `<stdbit.h>` — Bit utilities

**Available since C23.** Portable unsigned bit-counting and power-of-two operations, without writing target-specific instructions.

::: warning Beyond C99
Select the stated C version and check your implementation. This header is not part of ISO C99.
:::

## Count and round a capacity

```c [bits.c]
/* std: c23 */
#include <stdbit.h>
#include <stdio.h>

int main(void)
{
    unsigned value = 13;
    printf("ones=%u width=%u floor=%u ceil=%u\n",
           stdc_count_ones(value), stdc_bit_width(value),
           stdc_bit_floor(value), stdc_bit_ceil(value));
    return 0;
}
```

With a supporting library, output: `ones=3 width=4 floor=8 ceil=16`. Check the range before `bit_ceil` when inputs can exceed the highest representable power of two.

## C99 alternative

```c [count-bits.c]
#include <stdio.h>

static unsigned count_ones(unsigned value)
{
    unsigned count = 0;
    while (value != 0) { value &= value - 1; ++count; }
    return count;
}

int main(void)
{
    printf("%u\n", count_ones(13U));
    return 0;
}
```

Output: `3`. GCC's `__builtin_popcount` is another option for a clearly labeled compiler-specific implementation. Older `__builtin_clz`/`ctz` interfaces generally require nonzero input; they are not identical to C23 zero-handling rules.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `__STDC_VERSION_STDBIT_H__`, `__STDC_ENDIAN_LITTLE__`, `__STDC_ENDIAN_BIG__`, `__STDC_ENDIAN_NATIVE__` | C23 | Header version and implementation byte-order indicators. |
| `stdc_leading_zeros`, `stdc_leading_zeros_uc`, `stdc_leading_zeros_us`, `stdc_leading_zeros_ui`, `stdc_leading_zeros_ul`, `stdc_leading_zeros_ull` | C23 | Count zero bits before the most significant one; zero input returns the type width. |
| `stdc_leading_ones`, `stdc_leading_ones_uc`, `stdc_leading_ones_us`, `stdc_leading_ones_ui`, `stdc_leading_ones_ul`, `stdc_leading_ones_ull` | C23 | Count one bits from the most significant end; all-ones returns the type width. |
| `stdc_first_leading_zero`, `stdc_first_leading_zero_uc`, `stdc_first_leading_zero_us`, `stdc_first_leading_zero_ui`, `stdc_first_leading_zero_ul`, `stdc_first_leading_zero_ull` | C23 | One-based position of the first zero from the most significant end; zero result if absent. |
| `stdc_first_leading_one`, `stdc_first_leading_one_uc`, `stdc_first_leading_one_us`, `stdc_first_leading_one_ui`, `stdc_first_leading_one_ul`, `stdc_first_leading_one_ull` | C23 | One-based position of the first one from the most significant end; zero result for zero input. |
| `stdc_first_trailing_zero`, `stdc_first_trailing_zero_uc`, `stdc_first_trailing_zero_us`, `stdc_first_trailing_zero_ui`, `stdc_first_trailing_zero_ul`, `stdc_first_trailing_zero_ull` | C23 | One-based position of the first zero from the least significant end; zero result if absent. |
| `stdc_first_trailing_one`, `stdc_first_trailing_one_uc`, `stdc_first_trailing_one_us`, `stdc_first_trailing_one_ui`, `stdc_first_trailing_one_ul`, `stdc_first_trailing_one_ull` | C23 | One-based position of the first one from the least significant end; zero result for zero input. |
| `stdc_count_zeros`, `stdc_count_zeros_uc`, `stdc_count_zeros_us`, `stdc_count_zeros_ui`, `stdc_count_zeros_ul`, `stdc_count_zeros_ull` | C23 | Count all zero bits in the unsigned representation. |
| `stdc_count_ones`, `stdc_count_ones_uc`, `stdc_count_ones_us`, `stdc_count_ones_ui`, `stdc_count_ones_ul`, `stdc_count_ones_ull` | C23 | Count all one bits in the unsigned representation (population count). |
| `stdc_has_single_bit`, `stdc_has_single_bit_uc`, `stdc_has_single_bit_us`, `stdc_has_single_bit_ui`, `stdc_has_single_bit_ul`, `stdc_has_single_bit_ull` | C23 | Test whether the value is a nonzero power of two. |
| `stdc_bit_width`, `stdc_bit_width_uc`, `stdc_bit_width_us`, `stdc_bit_width_ui`, `stdc_bit_width_ul`, `stdc_bit_width_ull` | C23 | Bits needed to represent the value; zero input yields zero. |
| `stdc_bit_floor`, `stdc_bit_floor_uc`, `stdc_bit_floor_us`, `stdc_bit_floor_ui`, `stdc_bit_floor_ul`, `stdc_bit_floor_ull` | C23 | Largest power of two no greater than the value; zero input yields zero. |
| `stdc_bit_ceil`, `stdc_bit_ceil_uc`, `stdc_bit_ceil_us`, `stdc_bit_ceil_ui`, `stdc_bit_ceil_ul`, `stdc_bit_ceil_ull` | C23 | Smallest power of two no less than the value; zero/one yield one. Behavior is undefined if the result cannot be represented. |
| `stdc_trailing_zeros`, `stdc_trailing_zeros_uc`, `stdc_trailing_zeros_us`, `stdc_trailing_zeros_ui`, `stdc_trailing_zeros_ul`, `stdc_trailing_zeros_ull` | C23 | Count zero bits from the least significant end; zero input returns the type width. |
| `stdc_trailing_ones`, `stdc_trailing_ones_uc`, `stdc_trailing_ones_us`, `stdc_trailing_ones_ui`, `stdc_trailing_ones_ul`, `stdc_trailing_ones_ull` | C23 | Count one bits from the least significant end; all-ones returns the type width. |

### `__STDC_VERSION_STDBIT_H__`, `__STDC_ENDIAN_LITTLE__`, `__STDC_ENDIAN_BIG__`, `__STDC_ENDIAN_NATIVE__` {#ref-stdc-version-stdbit-h}

Header version and implementation byte-order indicators. These describe the implementation, not a required file/protocol format. An external format can still require explicit encoding regardless of the host byte order.

### `stdc_leading_zeros`, `stdc_leading_zeros_uc`, `stdc_leading_zeros_us`, `stdc_leading_zeros_ui`, `stdc_leading_zeros_ul`, `stdc_leading_zeros_ull` {#ref-stdc-leading-zeros}

Count zero bits before the most significant one; zero input returns the type width. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_leading_ones`, `stdc_leading_ones_uc`, `stdc_leading_ones_us`, `stdc_leading_ones_ui`, `stdc_leading_ones_ul`, `stdc_leading_ones_ull` {#ref-stdc-leading-ones}

Count one bits from the most significant end; all-ones returns the type width. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_first_leading_zero`, `stdc_first_leading_zero_uc`, `stdc_first_leading_zero_us`, `stdc_first_leading_zero_ui`, `stdc_first_leading_zero_ul`, `stdc_first_leading_zero_ull` {#ref-stdc-first-leading-zero}

One-based position of the first zero from the most significant end; zero result if absent. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_first_leading_one`, `stdc_first_leading_one_uc`, `stdc_first_leading_one_us`, `stdc_first_leading_one_ui`, `stdc_first_leading_one_ul`, `stdc_first_leading_one_ull` {#ref-stdc-first-leading-one}

One-based position of the first one from the most significant end; zero result for zero input. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_first_trailing_zero`, `stdc_first_trailing_zero_uc`, `stdc_first_trailing_zero_us`, `stdc_first_trailing_zero_ui`, `stdc_first_trailing_zero_ul`, `stdc_first_trailing_zero_ull` {#ref-stdc-first-trailing-zero}

One-based position of the first zero from the least significant end; zero result if absent. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_first_trailing_one`, `stdc_first_trailing_one_uc`, `stdc_first_trailing_one_us`, `stdc_first_trailing_one_ui`, `stdc_first_trailing_one_ul`, `stdc_first_trailing_one_ull` {#ref-stdc-first-trailing-one}

One-based position of the first one from the least significant end; zero result for zero input. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_count_zeros`, `stdc_count_zeros_uc`, `stdc_count_zeros_us`, `stdc_count_zeros_ui`, `stdc_count_zeros_ul`, `stdc_count_zeros_ull` {#ref-stdc-count-zeros}

Count all zero bits in the unsigned representation. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_count_ones`, `stdc_count_ones_uc`, `stdc_count_ones_us`, `stdc_count_ones_ui`, `stdc_count_ones_ul`, `stdc_count_ones_ull` {#ref-stdc-count-ones}

Count all one bits in the unsigned representation (population count). The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_has_single_bit`, `stdc_has_single_bit_uc`, `stdc_has_single_bit_us`, `stdc_has_single_bit_ui`, `stdc_has_single_bit_ul`, `stdc_has_single_bit_ull` {#ref-stdc-has-single-bit}

Test whether the value is a nonzero power of two. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_bit_width`, `stdc_bit_width_uc`, `stdc_bit_width_us`, `stdc_bit_width_ui`, `stdc_bit_width_ul`, `stdc_bit_width_ull` {#ref-stdc-bit-width}

Bits needed to represent the value; zero input yields zero. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_bit_floor`, `stdc_bit_floor_uc`, `stdc_bit_floor_us`, `stdc_bit_floor_ui`, `stdc_bit_floor_ul`, `stdc_bit_floor_ull` {#ref-stdc-bit-floor}

Largest power of two no greater than the value; zero input yields zero. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_bit_ceil`, `stdc_bit_ceil_uc`, `stdc_bit_ceil_us`, `stdc_bit_ceil_ui`, `stdc_bit_ceil_ul`, `stdc_bit_ceil_ull` {#ref-stdc-bit-ceil}

Smallest power of two no less than the value; zero/one yield one. Behavior is undefined if the result cannot be represented. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_trailing_zeros`, `stdc_trailing_zeros_uc`, `stdc_trailing_zeros_us`, `stdc_trailing_zeros_ui`, `stdc_trailing_zeros_ul`, `stdc_trailing_zeros_ull` {#ref-stdc-trailing-zeros}

Count zero bits from the least significant end; zero input returns the type width. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

### `stdc_trailing_ones`, `stdc_trailing_ones_uc`, `stdc_trailing_ones_us`, `stdc_trailing_ones_ui`, `stdc_trailing_ones_ul`, `stdc_trailing_ones_ull` {#ref-stdc-trailing-ones}

Count one bits from the least significant end; all-ones returns the type width. The type-generic macro accepts an unsigned integer type (not plain char/bool); explicit suffixes select unsigned char, short, int, long, or long long. Counts/positions use unsigned int, has_single_bit returns bool, and bit_floor/bit_ceil preserve the input unsigned type.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
