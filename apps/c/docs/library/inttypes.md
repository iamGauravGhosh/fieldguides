# `<inttypes.h>` — Integer formatting

**Available since C99.** Portable formatting, scanning, and conversion helpers for the types in <stdint.h>.

## Adjacent string literals make portable formats

```c [integer-formats.c]
#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

int main(void)
{
    uintmax_t total = UINTMAX_C(123456789);
    intmax_t delta = -INTMAX_C(25);
    printf("total=%" PRIuMAX " delta=%" PRIdMAX "\n", total, delta);
    return 0;
}
```

Output: `total=123456789 delta=-25`. The macros expand to fragments of a string literal. They do not include the initial `%`.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `imaxabs`, `imaxdiv`, `imaxdiv_t` | C99 | Compute intmax_t absolute value or quotient/remainder. |
| `strtoimax`, `strtoumax`, `wcstoimax`, `wcstoumax` | C99 | Convert byte or wide strings to the widest integer types. |
| `PRId8`, `PRId16`, `PRId32`, `PRId64`, `PRIi8`, `PRIi16`, `PRIi32`, `PRIi64`, `PRIu8`, `PRIu16`, `PRIu32`, `PRIu64`, `PRIo8`, `PRIo16`, `PRIo32`, `PRIo64`, `PRIx8`, `PRIx16`, `PRIx32`, `PRIx64`, `PRIX8`, `PRIX16`, `PRIX32`, `PRIX64` | C99 | printf fragments for exact-width signed/unsigned integer types when provided. |
| `SCNd8`, `SCNd16`, `SCNd32`, `SCNd64`, `SCNi8`, `SCNi16`, `SCNi32`, `SCNi64`, `SCNu8`, `SCNu16`, `SCNu32`, `SCNu64`, `SCNo8`, `SCNo16`, `SCNo32`, `SCNo64`, `SCNx8`, `SCNx16`, `SCNx32`, `SCNx64` | C99 | scanf fragments for exact-width integer destinations when provided. |

### `imaxabs`, `imaxdiv`, `imaxdiv_t` {#ref-imaxabs}

Compute intmax_t absolute value or quotient/remainder. imaxabs requires the positive result to be representable; INTMAX_MIN may violate this. imaxdiv returns quot/rem fields and requires nonzero divisor and representable quotient.

### `strtoimax`, `strtoumax`, `wcstoimax`, `wcstoumax` {#ref-strtoimax}

Convert byte or wide strings to the widest integer types. Use errno, end pointers, and explicit application-range validation as with strtol. Unsigned conversions can accept a minus sign; reject it explicitly if your grammar requires nonnegative text.

### `PRId8`, `PRId16`, `PRId32`, `PRId64`, `PRIi8`, `PRIi16`, `PRIi32`, `PRIi64`, `PRIu8`, `PRIu16`, `PRIu32`, `PRIu64`, `PRIo8`, `PRIo16`, `PRIo32`, `PRIo64`, `PRIx8`, `PRIx16`, `PRIx32`, `PRIx64`, `PRIX8`, `PRIX16`, `PRIX32`, `PRIX64` {#ref-prid8}

printf fragments for exact-width signed/unsigned integer types when provided. Compose with adjacent literals: `printf("%" PRIu32, value)`. The same d/i/o/u/x/X families exist with LEAST8/16/32/64, FAST8/16/32/64, MAX, and PTR suffixes, subject to type availability.

### `SCNd8`, `SCNd16`, `SCNd32`, `SCNd64`, `SCNi8`, `SCNi16`, `SCNi32`, `SCNi64`, `SCNu8`, `SCNu16`, `SCNu32`, `SCNu64`, `SCNo8`, `SCNo16`, `SCNo32`, `SCNo64`, `SCNx8`, `SCNx16`, `SCNx32`, `SCNx64` {#ref-scnd8}

scanf fragments for exact-width integer destinations when provided. The corresponding LEAST, FAST, MAX, and PTR families cover their types. Pass a pointer to the matching type and check the assignment count. Out-of-range scanf input remains unsafe; parsing with strtoimax and checking the range is usually better for external input.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
