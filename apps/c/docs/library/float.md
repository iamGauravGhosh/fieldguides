# `<float.h>` — Floating-point limits

**Available since C90.** Describe the range, precision, and evaluation properties of the implementation's floating types.

## Preserve a value through decimal text

```c [float-limits.c]
#include <float.h>
#include <stdio.h>

int main(void)
{
    double value = 1.0 / 10.0;
    printf("value=%.*g\n", DECIMAL_DIG, value);
    printf("double decimal digits=%d, epsilon=%g\n", DBL_DIG, DBL_EPSILON);
    return 0;
}
```

Exact output is implementation-dependent. Scientific computations need domain-based error budgets: near-zero tests usually require an absolute tolerance, and large-magnitude comparisons often need a relative tolerance. Handle infinities and NaNs deliberately.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `FLT_RADIX`, `FLT_ROUNDS`, `FLT_DIG`, `DBL_DIG`, `LDBL_DIG`, `FLT_MANT_DIG`, `DBL_MANT_DIG`, `LDBL_MANT_DIG` | C90 | Floating radix, rounding information, and decimal/binary precision. |
| `FLT_MIN`, `DBL_MIN`, `LDBL_MIN`, `FLT_MAX`, `DBL_MAX`, `LDBL_MAX`, `FLT_EPSILON`, `DBL_EPSILON`, `LDBL_EPSILON` | C90 | Minimum positive normal values, finite maxima, and spacing above 1. |
| `FLT_MIN_EXP`, `DBL_MIN_EXP`, `LDBL_MIN_EXP`, `FLT_MAX_EXP`, `DBL_MAX_EXP`, `LDBL_MAX_EXP`, `FLT_MIN_10_EXP`, `DBL_MIN_10_EXP`, `LDBL_MIN_10_EXP`, `FLT_MAX_10_EXP`, `DBL_MAX_10_EXP`, `LDBL_MAX_10_EXP` | C90 | Exponent bounds in the type radix or in decimal. |
| `DECIMAL_DIG`, `FLT_EVAL_METHOD` | C99 | Round-trip decimal precision across types and permitted evaluation format. |
| `FLT_DECIMAL_DIG`, `DBL_DECIMAL_DIG`, `LDBL_DECIMAL_DIG`, `FLT_TRUE_MIN`, `DBL_TRUE_MIN`, `LDBL_TRUE_MIN`, `FLT_HAS_SUBNORM`, `DBL_HAS_SUBNORM`, `LDBL_HAS_SUBNORM` | C11 | Per-type round-trip digits, true positive minima, and subnormal support indicators. |

### `FLT_RADIX`, `FLT_ROUNDS`, `FLT_DIG`, `DBL_DIG`, `LDBL_DIG`, `FLT_MANT_DIG`, `DBL_MANT_DIG`, `LDBL_MANT_DIG` {#ref-flt-radix}

Floating radix, rounding information, and decimal/binary precision. DIG gives a decimal-digit precision guarantee; MANT_DIG counts base-FLT_RADIX significand digits. Do not assume IEEE binary32/binary64 merely from the type names.

### `FLT_MIN`, `DBL_MIN`, `LDBL_MIN`, `FLT_MAX`, `DBL_MAX`, `LDBL_MAX`, `FLT_EPSILON`, `DBL_EPSILON`, `LDBL_EPSILON` {#ref-flt-min}

Minimum positive normal values, finite maxima, and spacing above 1. MIN is not the most negative value and does not include possible subnormal values. EPSILON is a local spacing measurement near 1, not a universal comparison tolerance.

### `FLT_MIN_EXP`, `DBL_MIN_EXP`, `LDBL_MIN_EXP`, `FLT_MAX_EXP`, `DBL_MAX_EXP`, `LDBL_MAX_EXP`, `FLT_MIN_10_EXP`, `DBL_MIN_10_EXP`, `LDBL_MIN_10_EXP`, `FLT_MAX_10_EXP`, `DBL_MAX_10_EXP`, `LDBL_MAX_10_EXP` {#ref-flt-min-exp}

Exponent bounds in the type radix or in decimal. Use for numerical planning, not to infer a portable raw byte layout.

### `DECIMAL_DIG`, `FLT_EVAL_METHOD` {#ref-decimal-dig}

Round-trip decimal precision across types and permitted evaluation format. FLT_EVAL_METHOD describes whether intermediate arithmetic may use wider precision/range. Assignment/casts have specified rounding effects; do not rely on a debugger display alone to infer expression behavior.

### `FLT_DECIMAL_DIG`, `DBL_DECIMAL_DIG`, `LDBL_DECIMAL_DIG`, `FLT_TRUE_MIN`, `DBL_TRUE_MIN`, `LDBL_TRUE_MIN`, `FLT_HAS_SUBNORM`, `DBL_HAS_SUBNORM`, `LDBL_HAS_SUBNORM` {#ref-flt-decimal-dig}

Per-type round-trip digits, true positive minima, and subnormal support indicators. These additions are not C99. On C99 use DECIMAL_DIG when you need sufficient decimal precision for the supported floating types.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
