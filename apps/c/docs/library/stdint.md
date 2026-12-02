# `<stdint.h>` — Fixed-width integers

**Available since C99.** Choose integer types by required width or range, not assumptions about int and long.

## Store and print an exact-width value

```c [widths.c]
#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

int main(void)
{
#ifdef UINT32_MAX
    uint32_t packet_id = UINT32_C(123456);
    printf("id=%" PRIu32 "\n", packet_id);
#else
    uint_least32_t packet_id = UINT32_C(123456);
    printf("id=%" PRIuLEAST32 "\n", packet_id);
#endif
    return 0;
}
```

Output: `id=123456`. Even if `uint32_t` exists, its bytes still have target-dependent order. Encode bytes explicitly for external formats. See [inttypes](./inttypes) for portable format macros.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `int8_t`, `int16_t`, `int32_t`, `int64_t`, `uint8_t`, `uint16_t`, `uint32_t`, `uint64_t` | C99 | Optional exact-width integer typedefs. |
| `int_least8_t`, `int_least16_t`, `int_least32_t`, `int_least64_t`, `uint_least8_t`, `uint_least16_t`, `uint_least32_t`, `uint_least64_t` | C99 | Integer types with at least the requested width. |
| `int_fast8_t`, `int_fast16_t`, `int_fast32_t`, `int_fast64_t`, `uint_fast8_t`, `uint_fast16_t`, `uint_fast32_t`, `uint_fast64_t` | C99 | Implementation-selected fast types meeting minimum widths. |
| `intptr_t`, `uintptr_t`, `intmax_t`, `uintmax_t` | C99 | Optional pointer-round-trip integer types and the widest standard integer types. |
| `INT8_MIN`, `INT8_MAX`, `UINT8_MAX`, `INT16_MIN`, `INT16_MAX`, `UINT16_MAX`, `INT32_MIN`, `INT32_MAX`, `UINT32_MAX`, `INT64_MIN`, `INT64_MAX`, `UINT64_MAX` | C99 | Limit macros for the exact-width types, when those types exist. |
| `INT8_C`, `INT16_C`, `INT32_C`, `INT64_C`, `UINT8_C`, `UINT16_C`, `UINT32_C`, `UINT64_C`, `INTMAX_C`, `UINTMAX_C` | C99 | Construct integer constants with suitable promoted least-width/max-width types. |
| `SIZE_MAX`, `PTRDIFF_MIN`, `PTRDIFF_MAX`, `INTPTR_MIN`, `INTPTR_MAX`, `UINTPTR_MAX`, `INTMAX_MIN`, `INTMAX_MAX`, `UINTMAX_MAX`, `SIG_ATOMIC_MIN`, `SIG_ATOMIC_MAX`, `WCHAR_MIN`, `WCHAR_MAX`, `WINT_MIN`, `WINT_MAX` | C99 | Limits for additional standard integer types. |

### `int8_t`, `int16_t`, `int32_t`, `int64_t`, `uint8_t`, `uint16_t`, `uint32_t`, `uint64_t` {#ref-int8-t}

Optional exact-width integer typedefs. Provided only when the implementation has a suitable type with exactly that width and no padding. Exact signed types use two's complement. Test the corresponding limit macro when availability matters.

### `int_least8_t`, `int_least16_t`, `int_least32_t`, `int_least64_t`, `uint_least8_t`, `uint_least16_t`, `uint_least32_t`, `uint_least64_t` {#ref-int-least8-t}

Integer types with at least the requested width. These minimum-width families are required. Choose them when a range matters but an exact representation does not.

### `int_fast8_t`, `int_fast16_t`, `int_fast32_t`, `int_fast64_t`, `uint_fast8_t`, `uint_fast16_t`, `uint_fast32_t`, `uint_fast64_t` {#ref-int-fast8-t}

Implementation-selected fast types meeting minimum widths. A fast8 type may be much wider than 8 bits. They are not a portable serialization representation.

### `intptr_t`, `uintptr_t`, `intmax_t`, `uintmax_t` {#ref-intptr-t}

Optional pointer-round-trip integer types and the widest standard integer types. intptr_t/uintptr_t, when provided, can round-trip void pointers; pointer-to-integer numeric meaning is implementation-defined. intmax_t/uintmax_t can represent values of any corresponding signed/unsigned integer type in this standard version.

### `INT8_MIN`, `INT8_MAX`, `UINT8_MAX`, `INT16_MIN`, `INT16_MAX`, `UINT16_MAX`, `INT32_MIN`, `INT32_MAX`, `UINT32_MAX`, `INT64_MIN`, `INT64_MAX`, `UINT64_MAX` {#ref-int8-min}

Limit macros for the exact-width types, when those types exist. Use these macros as feature checks too. Least/fast, pointer, max-width, size, ptrdiff, signal, and wide-character types have their associated limit macros.

### `INT8_C`, `INT16_C`, `INT32_C`, `INT64_C`, `UINT8_C`, `UINT16_C`, `UINT32_C`, `UINT64_C`, `INTMAX_C`, `UINTMAX_C` {#ref-int8-c}

Construct integer constants with suitable promoted least-width/max-width types. These are function-like macros, such as UINT64_C(1000000). Their resulting type follows the promoted corresponding least-width type, not necessarily the identically numbered exact-width typedef.

### `SIZE_MAX`, `PTRDIFF_MIN`, `PTRDIFF_MAX`, `INTPTR_MIN`, `INTPTR_MAX`, `UINTPTR_MAX`, `INTMAX_MIN`, `INTMAX_MAX`, `UINTMAX_MAX`, `SIG_ATOMIC_MIN`, `SIG_ATOMIC_MAX`, `WCHAR_MIN`, `WCHAR_MAX`, `WINT_MIN`, `WINT_MAX` {#ref-size-max}

Limits for additional standard integer types. Some macros are conditional on the corresponding type. Check allocation arithmetic against SIZE_MAX before multiplying or adding sizes.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
