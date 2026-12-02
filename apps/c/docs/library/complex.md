# `<complex.h>` — Complex numbers

**Available since C99.** Use pairs of real and imaginary components directly in arithmetic.

## A complex square root

```c [complex-root.c]
#include <complex.h>
#include <stdio.h>

int main(void)
{
    double complex z = -1.0 + 0.0 * I;
    double complex root = csqrt(z);
    printf("%.1f %+.1fi\n", creal(root), cimag(root));
    double complex product = (1.0 + 2.0 * I) * conj(1.0 + 2.0 * I);
    printf("product=%.1f %+.1fi\n", creal(product), cimag(product));
    return 0;
}
```

Typical output: `0.0 +1.0i` and `product=5.0 +0.0i`. Use `-lm` when linking on GNU/Linux. There is no printf conversion for an entire complex number; print its components.

## Choose the right meaning

`cabs(z)` is its magnitude; `carg(z)` is its phase angle in radians; `conj(z)` flips the imaginary sign. `clog` uses a principal branch, so familiar real algebraic identities may not extend unchanged across branch cuts. Later C versions permit implementations without complex support via feature macros; check your target for portable advanced numerical code.

## _Complex, _Imaginary and GCC {#complex-and-imaginary}

C99 _Complex creates a type with real and imaginary components; complex in this header is a convenience macro. The keyword _Imaginary describes optional imaginary types under the standard's conditional imaginary support. [GCC explicitly does not implement those optional Annex G imaginary types](https://gcc.gnu.org/projects/c-status.html). For ordinary GCC C99 code use double complex with I, as above. GNU complex integer types and suffixes such as 2.0i are extensions in C99, distinct from standard floating complex arithmetic. See [GCC complex types](https://gcc.gnu.org/onlinedocs/gcc/Complex.html).

## Each complex operation

All these functions are C99. Inverse operations choose specified principal branches; use the primary specification for values on a branch cut, infinities, NaNs, and signed zeros.

### `cacos` {#operation-cacos}

```c
double complex cacos(double complex z);
```

Principal complex inverse cosine. The `f` and `l` forms select the corresponding component precision.

### `casin` {#operation-casin}

```c
double complex casin(double complex z);
```

Principal complex inverse sine. The `f` and `l` forms select the corresponding component precision.

### `catan` {#operation-catan}

```c
double complex catan(double complex z);
```

Principal complex inverse tangent. The `f` and `l` forms select the corresponding component precision.

### `ccos` {#operation-ccos}

```c
double complex ccos(double complex z);
```

Complex cosine, with the real component interpreted in radians. The `f` and `l` forms select the corresponding component precision.

### `csin` {#operation-csin}

```c
double complex csin(double complex z);
```

Complex sine. The `f` and `l` forms select the corresponding component precision.

### `ctan` {#operation-ctan}

```c
double complex ctan(double complex z);
```

Complex tangent. The `f` and `l` forms select the corresponding component precision.

### `cacosh` {#operation-cacosh}

```c
double complex cacosh(double complex z);
```

Principal complex inverse hyperbolic cosine. The `f` and `l` forms select the corresponding component precision.

### `casinh` {#operation-casinh}

```c
double complex casinh(double complex z);
```

Principal complex inverse hyperbolic sine. The `f` and `l` forms select the corresponding component precision.

### `catanh` {#operation-catanh}

```c
double complex catanh(double complex z);
```

Principal complex inverse hyperbolic tangent. The `f` and `l` forms select the corresponding component precision.

### `ccosh` {#operation-ccosh}

```c
double complex ccosh(double complex z);
```

Complex hyperbolic cosine. The `f` and `l` forms select the corresponding component precision.

### `csinh` {#operation-csinh}

```c
double complex csinh(double complex z);
```

Complex hyperbolic sine. The `f` and `l` forms select the corresponding component precision.

### `ctanh` {#operation-ctanh}

```c
double complex ctanh(double complex z);
```

Complex hyperbolic tangent. The `f` and `l` forms select the corresponding component precision.

### `cexp` {#operation-cexp}

```c
double complex cexp(double complex z);
```

Complex exponential; for x+iy, combines exp(x) with cos(y)+i*sin(y). The `f` and `l` forms select the corresponding component precision.

### `clog` {#operation-clog}

```c
double complex clog(double complex z);
```

Principal complex natural logarithm: log of magnitude plus i times phase, with a branch cut along the negative real axis. The `f` and `l` forms select the corresponding component precision.

### `cpow` {#operation-cpow}

```c
double complex cpow(double complex x, double complex y);
```

Principal complex power, conceptually exp(y*log(x)), with branch and special-value rules. The `f` and `l` forms select the corresponding component precision.

### `csqrt` {#operation-csqrt}

```c
double complex csqrt(double complex z);
```

Principal complex square root with nonnegative real part and a branch cut along the negative real axis. The `f` and `l` forms select the corresponding component precision.

### `cabs` {#operation-cabs}

```c
double cabs(double complex z);
```

Real magnitude (distance from zero) of a complex value. The `f` and `l` forms select the corresponding component precision.

### `carg` {#operation-carg}

```c
double carg(double complex z);
```

Real phase angle in radians, with sign/quadrant rules analogous to atan2. The `f` and `l` forms select the corresponding component precision.

### `creal` {#operation-creal}

```c
double creal(double complex z);
```

Real component of a complex value. The `f` and `l` forms select the corresponding component precision.

### `cimag` {#operation-cimag}

```c
double cimag(double complex z);
```

Imaginary component of a complex value. The `f` and `l` forms select the corresponding component precision.

### `conj` {#operation-conj}

```c
double complex conj(double complex z);
```

Conjugate: preserve the real component and negate the imaginary component. The `f` and `l` forms select the corresponding component precision.

### `cproj` {#operation-cproj}

```c
double complex cproj(double complex z);
```

Projection onto the Riemann sphere; infinite components map to an infinity with the specified signed-zero imaginary part. The `f` and `l` forms select the corresponding component precision.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `complex`, `_Complex_I`, `I`, `imaginary`, `_Imaginary_I` | C99 | Convenience macros for complex and, conditionally, imaginary arithmetic. |
| `cacos`, `cacosf`, `cacosl`, `casin`, `casinf`, `casinl`, `catan`, `catanf`, `catanl`, `ccos`, `ccosf`, `ccosl`, `csin`, `csinf`, `csinl`, `ctan`, `ctanf`, `ctanl` | C99 | Complex trigonometric and inverse trigonometric functions. |
| `cacosh`, `cacoshf`, `cacoshl`, `casinh`, `casinhf`, `casinhl`, `catanh`, `catanhf`, `catanhl`, `ccosh`, `ccoshf`, `ccoshl`, `csinh`, `csinhf`, `csinhl`, `ctanh`, `ctanhf`, `ctanhl` | C99 | Complex hyperbolic and inverse hyperbolic functions. |
| `cexp`, `cexpf`, `cexpl`, `clog`, `clogf`, `clogl`, `cpow`, `cpowf`, `cpowl`, `csqrt`, `csqrtf`, `csqrtl` | C99 | Complex exponential, natural logarithm, power, and square root. |
| `cabs`, `cabsf`, `cabsl`, `carg`, `cargf`, `cargl`, `creal`, `crealf`, `creall`, `cimag`, `cimagf`, `cimagl`, `conj`, `conjf`, `conjl`, `cproj`, `cprojf`, `cprojl` | C99 | Magnitude, phase angle, components, conjugation, and projection. |
| `CMPLX`, `CMPLXF`, `CMPLXL` | C11 | Construct complex values from real and imaginary components. |

### `complex`, `_Complex_I`, `I`, `imaginary`, `_Imaginary_I` {#ref-complex}

Convenience macros for complex and, conditionally, imaginary arithmetic. complex names _Complex and I supplies an imaginary unit. Imaginary-type support and _Imaginary_I are conditional; GCC primarily uses complex types. Do not choose I as a variable name after including this header.

### `cacos`, `cacosf`, `cacosl`, `casin`, `casinf`, `casinl`, `catan`, `catanf`, `catanl`, `ccos`, `ccosf`, `ccosl`, `csin`, `csinf`, `csinl`, `ctan`, `ctanf`, `ctanl` {#ref-cacos}

Complex trigonometric and inverse trigonometric functions. Unsuffixed operations use double complex, f uses float complex, and l uses long double complex. cabs/carg/creal/cimag return the corresponding real type. Inverse functions have specified branch cuts; signed zero can affect which side of a cut is selected. Domain/range error reporting is not simply the real math errno contract.

### `cacosh`, `cacoshf`, `cacoshl`, `casinh`, `casinhf`, `casinhl`, `catanh`, `catanhf`, `catanhl`, `ccosh`, `ccoshf`, `ccoshl`, `csinh`, `csinhf`, `csinhl`, `ctanh`, `ctanhf`, `ctanhl` {#ref-cacosh}

Complex hyperbolic and inverse hyperbolic functions. Unsuffixed operations use double complex, f uses float complex, and l uses long double complex. cabs/carg/creal/cimag return the corresponding real type. Inverse functions have specified branch cuts; signed zero can affect which side of a cut is selected. Domain/range error reporting is not simply the real math errno contract.

### `cexp`, `cexpf`, `cexpl`, `clog`, `clogf`, `clogl`, `cpow`, `cpowf`, `cpowl`, `csqrt`, `csqrtf`, `csqrtl` {#ref-cexp}

Complex exponential, natural logarithm, power, and square root. Unsuffixed operations use double complex, f uses float complex, and l uses long double complex. cabs/carg/creal/cimag return the corresponding real type. Inverse functions have specified branch cuts; signed zero can affect which side of a cut is selected. Domain/range error reporting is not simply the real math errno contract.

### `cabs`, `cabsf`, `cabsl`, `carg`, `cargf`, `cargl`, `creal`, `crealf`, `creall`, `cimag`, `cimagf`, `cimagl`, `conj`, `conjf`, `conjl`, `cproj`, `cprojf`, `cprojl` {#ref-cabs}

Magnitude, phase angle, components, conjugation, and projection. Unsuffixed operations use double complex, f uses float complex, and l uses long double complex. cabs/carg/creal/cimag return the corresponding real type. Inverse functions have specified branch cuts; signed zero can affect which side of a cut is selected. Domain/range error reporting is not simply the real math errno contract.

### `CMPLX`, `CMPLXF`, `CMPLXL` {#ref-cmplx}

Construct complex values from real and imaginary components. Useful for preserving components such as signed zeros/infinities without evaluating real + imaginary*I in an unexpected way. These constructors are not C99.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
