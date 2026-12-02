# `<tgmath.h>` — Type-generic mathematics

**Available since C99.** Dispatch mathematical operations to the appropriate real or complex precision using C99 type-generic macros.

## One spelling, different numeric types

```c [generic-math.c]
#include <complex.h>
#include <stdio.h>
#include <tgmath.h>

int main(void)
{
    float real = 9.0f;
    double complex z = -1.0 + 0.0 * I;
    float a = sqrt(real);
    double complex b = sqrt(z);
    printf("real=%.1f complex=%.1f %+.1fi\n", a, creal(b), cimag(b));
    return 0;
}
```

Typical output: `real=3.0 complex=0.0 +1.0i`. Link with `-lm`. This is C99 generic mathematics; it does not require C11 `_Generic` in application code. Avoid arguments with side effects when a macro's contract is unfamiliar.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `acos`, `asin`, `atan`, `acosh`, `asinh`, `atanh`, `cos`, `sin`, `tan`, `cosh`, `sinh`, `tanh`, `exp`, `log`, `pow`, `sqrt`, `fabs` | C99 | Type-generic macros that can select real or complex math functions. |
| `atan2`, `cbrt`, `ceil`, `copysign`, `erf`, `erfc`, `exp2`, `expm1`, `fdim`, `floor`, `fma`, `fmax`, `fmin`, `fmod`, `frexp`, `hypot`, `ilogb`, `ldexp`, `lgamma`, `llrint`, `llround`, `log10`, `log1p`, `log2`, `logb`, `lrint`, `lround`, `nearbyint`, `nextafter`, `nexttoward`, `remainder`, `remquo`, `rint`, `round`, `scalbln`, `scalbn`, `tgamma`, `trunc` | C99 | Type-generic real-only math operations. |
| `carg`, `cimag`, `conj`, `cproj`, `creal` | C99 | Type-generic complex operations. |

### `acos`, `asin`, `atan`, `acosh`, `asinh`, `atanh`, `cos`, `sin`, `tan`, `cosh`, `sinh`, `tanh`, `exp`, `log`, `pow`, `sqrt`, `fabs` {#ref-acos}

Type-generic macros that can select real or complex math functions. A complex argument selects the complex family where one exists (fabs maps complex input to cabs). For real generic parameters, long double takes precedence, integer types are treated like double, then double, then float. These are macros, not ordinary functions to take addresses of.

### `atan2`, `cbrt`, `ceil`, `copysign`, `erf`, `erfc`, `exp2`, `expm1`, `fdim`, `floor`, `fma`, `fmax`, `fmin`, `fmod`, `frexp`, `hypot`, `ilogb`, `ldexp`, `lgamma`, `llrint`, `llround`, `log10`, `log1p`, `log2`, `logb`, `lrint`, `lround`, `nearbyint`, `nextafter`, `nexttoward`, `remainder`, `remquo`, `rint`, `round`, `scalbln`, `scalbn`, `tgamma`, `trunc` {#ref-atan2}

Type-generic real-only math operations. Do not pass complex arguments to operations without a complex counterpart. Only specified generic parameters affect type selection; fixed pointer/integer parameters retain their required types.

### `carg`, `cimag`, `conj`, `cproj`, `creal` {#ref-carg}

Type-generic complex operations. Dispatch among the corresponding f/unsuffixed/l complex functions according to the generic argument type. Include math.h or complex.h directly instead when you want an explicit function and precision.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
