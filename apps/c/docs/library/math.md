# `<math.h>` — Real mathematics

**Available since C90.** Compute with real floating-point values. Link math examples with -lm on typical GNU/Linux toolchains.

## Accuracy-aware calculations — C99

```c [math.c]
#include <math.h>
#include <stdio.h>

int main(void)
{
    double x = 3.0, y = 4.0;
    printf("length=%.1f cube-root=%.1f\n", hypot(x, y), cbrt(-8.0));
    printf("round=%.0f floor=%.0f\n", round(-2.5), floor(-2.5));
    printf("small log=%g\n", log1p(1e-12));
    return 0;
}
```

```sh
gcc -std=c99 -Wall -Wextra -Wpedantic math.c -o math -lm
```

First two output lines: `length=5.0 cube-root=-2.0` and `round=-3 floor=-3`. `sqrt` is for nonnegative real inputs; use [complex](./complex) when the mathematical domain includes complex results.

## Validate a domain before calling

```c [math-domain.c]
#include <math.h>
#include <stdio.h>

int main(void)
{
    double input = -1.0;
    if (!isfinite(input) || input < 0.0) {
        puts("A finite nonnegative value is required");
        return 0;
    }
    printf("%g\n", sqrt(input));
    return 0;
}
```

The example rejects the input. For operations where you must detect floating exceptions or errno, clear the relevant indicator first and inspect it only when `math_errhandling` says that reporting mechanism is supported. Range errors can include underflow, not just overflow. See [fenv](./fenv).

## Choose a function intentionally

| Goal | Prefer | Reason |
| --- | --- | --- |
| Square root | `sqrt(x)` | Clearer and usually better than pow(x,0.5). |
| Distance | `hypot(x,y)` | Avoids unnecessary intermediate overflow/underflow. |
| Tiny adjustment near 1 | `log1p(x)` | Avoids losing x when forming 1+x. |
| Fractional part | `modf(x,&integer)` | Splits integral and fractional parts directly. |
| Round to nearest, ties away | `round(x)` | Unlike current-mode rint, its tie rule is explicit. |
| Move to adjacent representable value | `nextafter(x,y)` | Useful for representational boundary tests. |

The catalog includes all C99 real math base functions with their f/l variants. C23 adds optional extended numeric families and additional operations that this guide does not yet enumerate exhaustively.

## Each real math operation

These declarations show the double form. Except for parameters/returns with explicitly fixed types, append `f` for float or `l` for long double. The suffixed forms are C99. Domain and range errors follow the implementation's documented math error mechanism.

### `acos` — Inverse cosine, in radians, in [0, π] {#operation-acos}

```c
double acos(double x);
```

**Since C90.** Inverse cosine, in radians, in [0, π]. Requires x in [-1,1].

acos(1.0) gives 0.

### `asin` — Inverse sine, in radians, in [-π/2, π/2] {#operation-asin}

```c
double asin(double x);
```

**Since C90.** Inverse sine, in radians, in [-π/2, π/2]. Requires x in [-1,1].

asin(0.0) gives 0.

### `atan` — Inverse tangent in [-π/2, π/2]; handles any real x {#operation-atan}

```c
double atan(double x);
```

**Since C90.** Inverse tangent in [-π/2, π/2]; handles any real x.

atan(1.0) gives approximately π/4.

### `atan2` — Angle of the vector (x,y), using signs to select a quadrant {#operation-atan2}

```c
double atan2(double y, double x);
```

**Since C90.** Angle of the vector (x,y), using signs to select a quadrant. Signed zeros and both-zero handling depend on the supported floating semantics.

atan2(1.0, -1.0) gives approximately 3π/4.

### `cos` — Cosine of an angle in radians {#operation-cos}

```c
double cos(double x);
```

**Since C90.** Cosine of an angle in radians.

cos(0.0) gives 1.

### `sin` — Sine of an angle in radians {#operation-sin}

```c
double sin(double x);
```

**Since C90.** Sine of an angle in radians.

sin(0.0) gives 0.

### `tan` — Tangent of an angle in radians; values near odd multiples of π/2 are numerically sensitive {#operation-tan}

```c
double tan(double x);
```

**Since C90.** Tangent of an angle in radians; values near odd multiples of π/2 are numerically sensitive.

tan(0.0) gives 0.

### `acosh` — Inverse hyperbolic cosine; requires x >= 1 {#operation-acosh}

```c
double acosh(double x);
```

**Since C99.** Inverse hyperbolic cosine; requires x >= 1.

acosh(1.0) gives 0.

### `asinh` — Inverse hyperbolic sine; accepts any real x {#operation-asinh}

```c
double asinh(double x);
```

**Since C99.** Inverse hyperbolic sine; accepts any real x.

asinh(0.0) gives 0.

### `atanh` — Inverse hyperbolic tangent; finite real results require -1 < x < 1 {#operation-atanh}

```c
double atanh(double x);
```

**Since C99.** Inverse hyperbolic tangent; finite real results require -1 < x < 1. Endpoints can produce pole errors.

atanh(0.0) gives 0.

### `cosh` — Hyperbolic cosine; large magnitude inputs can overflow {#operation-cosh}

```c
double cosh(double x);
```

**Since C90.** Hyperbolic cosine; large magnitude inputs can overflow.

cosh(0.0) gives 1.

### `sinh` — Hyperbolic sine; large magnitude inputs can overflow {#operation-sinh}

```c
double sinh(double x);
```

**Since C90.** Hyperbolic sine; large magnitude inputs can overflow.

sinh(0.0) gives 0.

### `tanh` — Hyperbolic tangent, approaching -1 or 1 at large magnitudes {#operation-tanh}

```c
double tanh(double x);
```

**Since C90.** Hyperbolic tangent, approaching -1 or 1 at large magnitudes.

tanh(0.0) gives 0.

### `exp` — e raised to x; very large/small results can cause range errors {#operation-exp}

```c
double exp(double x);
```

**Since C90.** e raised to x; very large/small results can cause range errors.

exp(0.0) gives 1.

### `exp2` — 2 raised to x; useful for base-two scaling {#operation-exp2}

```c
double exp2(double x);
```

**Since C99.** 2 raised to x; useful for base-two scaling.

exp2(3.0) gives 8.

### `expm1` — e raised to x, minus 1, with improved accuracy near zero {#operation-expm1}

```c
double expm1(double x);
```

**Since C99.** e raised to x, minus 1, with improved accuracy near zero.

expm1(0.0) gives 0; expm1(1e-12) avoids subtracting two nearly equal numbers.

### `frexp` — Split a finite nonzero value as fraction * 2^exponent, with fraction magnitude in [0 {#operation-frexp}

```c
double frexp(double x, int *exponent);
```

**Since C90.** Split a finite nonzero value as fraction * 2^exponent, with fraction magnitude in [0.5,1). Writes through exponent.

frexp(8.0, &e) gives 0.5 and writes e=4.

### `ilogb` — Obtain the integer exponent of a nonzero finite value in radix FLT_RADIX {#operation-ilogb}

```c
int ilogb(double x);
```

**Since C99.** Obtain the integer exponent of a nonzero finite value in radix FLT_RADIX. Special values use specified macros/error rules.

For binary arithmetic, ilogb(8.0) gives 3.

### `ldexp` — Multiply x by 2^exponent, subject to range {#operation-ldexp}

```c
double ldexp(double x, int exponent);
```

**Since C90.** Multiply x by 2^exponent, subject to range.

ldexp(0.5, 4) gives 8.

### `log` — Natural logarithm {#operation-log}

```c
double log(double x);
```

**Since C90.** Natural logarithm. Negative real input is a domain error; zero is a pole.

log(1.0) gives 0.

### `log10` — Base-ten logarithm, with the same positive-domain requirement {#operation-log10}

```c
double log10(double x);
```

**Since C90.** Base-ten logarithm, with the same positive-domain requirement.

log10(100.0) gives approximately 2.

### `log1p` — Natural logarithm of 1+x, accurate near zero {#operation-log1p}

```c
double log1p(double x);
```

**Since C99.** Natural logarithm of 1+x, accurate near zero. Requires x >= -1 with a pole at -1.

log1p(1e-12) preserves a tiny positive adjustment.

### `log2` — Base-two logarithm for positive x; zero is a pole {#operation-log2}

```c
double log2(double x);
```

**Since C99.** Base-two logarithm for positive x; zero is a pole.

log2(8.0) gives 3.

### `logb` — The floating-point exponent of the magnitude of x in radix FLT_RADIX, returned as double; special values have specified behavior {#operation-logb}

```c
double logb(double x);
```

**Since C99.** The floating-point exponent of the magnitude of x in radix FLT_RADIX, returned as double; special values have specified behavior.

For binary arithmetic, logb(8.0) gives 3.0.

### `modf` — Split integral and fractional parts, both with the sign of x {#operation-modf}

```c
double modf(double x, double *integer);
```

**Since C90.** Split integral and fractional parts, both with the sign of x. Writes the integral part through a pointer.

modf(-2.75, &whole) gives -0.75 and writes -2.0.

### `scalbn` — Multiply by FLT_RADIX raised to n, subject to range {#operation-scalbn}

```c
double scalbn(double x, int n);
```

**Since C99.** Multiply by FLT_RADIX raised to n, subject to range.

For binary arithmetic, scalbn(1.5, 2) gives 6.

### `scalbln` — Like scalbn with a long exponent {#operation-scalbln}

```c
double scalbln(double x, long n);
```

**Since C99.** Like scalbn with a long exponent.

Useful when the exponent does not fit int, but the final result can still overflow.

### `cbrt` — Real cube root, including negative inputs {#operation-cbrt}

```c
double cbrt(double x);
```

**Since C99.** Real cube root, including negative inputs.

cbrt(-8.0) gives -2.

### `fabs` — Floating absolute value; not an integer conversion {#operation-fabs}

```c
double fabs(double x);
```

**Since C90.** Floating absolute value; not an integer conversion.

fabs(-2.5) gives 2.5.

### `hypot` — Euclidean length sqrt(x*x+y*y) without undue intermediate overflow/underflow {#operation-hypot}

```c
double hypot(double x, double y);
```

**Since C99.** Euclidean length sqrt(x*x+y*y) without undue intermediate overflow/underflow.

hypot(3.0, 4.0) gives 5.

### `pow` — Raise x to y {#operation-pow}

```c
double pow(double x, double y);
```

**Since C90.** Raise x to y. Negative bases with nonintegral exponents are outside the real domain; zero/negative exponent cases need care.

pow(2.0, 3.0) gives 8; do not use pow for exact integer arithmetic.

### `sqrt` — Nonnegative real square root {#operation-sqrt}

```c
double sqrt(double x);
```

**Since C90.** Nonnegative real square root. Negative finite input is a domain error.

sqrt(9.0) gives 3.

### `erf` — Gaussian error function, useful in probability and diffusion calculations {#operation-erf}

```c
double erf(double x);
```

**Since C99.** Gaussian error function, useful in probability and diffusion calculations.

erf(0.0) gives 0.

### `erfc` — Complementary error function, computed without subtracting erf from 1 near a tiny tail {#operation-erfc}

```c
double erfc(double x);
```

**Since C99.** Complementary error function, computed without subtracting erf from 1 near a tiny tail.

erfc(0.0) gives 1.

### `lgamma` — Natural logarithm of the absolute gamma function; poles occur at nonpositive integers {#operation-lgamma}

```c
double lgamma(double x);
```

**Since C99.** Natural logarithm of the absolute gamma function; poles occur at nonpositive integers.

lgamma(1.0) gives 0. GNU signgam is not part of this ISO C99 interface.

### `tgamma` — Gamma function, extending factorial: Γ(n)=(n-1)! for positive integers {#operation-tgamma}

```c
double tgamma(double x);
```

**Since C99.** Gamma function, extending factorial: Γ(n)=(n-1)! for positive integers. Nonpositive integers are poles/domain boundaries.

tgamma(5.0) gives approximately 24.

### `ceil` — Round toward positive infinity, returning a floating value {#operation-ceil}

```c
double ceil(double x);
```

**Since C90.** Round toward positive infinity, returning a floating value.

ceil(-2.7) gives -2.

### `floor` — Round toward negative infinity, returning a floating value {#operation-floor}

```c
double floor(double x);
```

**Since C90.** Round toward negative infinity, returning a floating value.

floor(-2.7) gives -3.

### `nearbyint` — Round using the current rounding direction without raising the inexact exception {#operation-nearbyint}

```c
double nearbyint(double x);
```

**Since C99.** Round using the current rounding direction without raising the inexact exception.

With nearest-even mode, nearbyint(2.5) gives 2.

### `rint` — Round using the current rounding direction; may raise the inexact exception {#operation-rint}

```c
double rint(double x);
```

**Since C99.** Round using the current rounding direction; may raise the inexact exception.

With nearest-even mode, rint(3.5) gives 4.

### `lrint` — Round using the current direction and return long {#operation-lrint}

```c
long lrint(double x);
```

**Since C99.** Round using the current direction and return long. The rounded result must fit.

With nearest-even mode, lrint(2.5) gives 2.

### `llrint` — Like lrint, returning long long {#operation-llrint}

```c
long long llrint(double x);
```

**Since C99.** Like lrint, returning long long.

Use when the result's valid range requires long long; still check range before relying on it.

### `round` — Nearest integer value, halfway cases away from zero, independent of current rounding direction {#operation-round}

```c
double round(double x);
```

**Since C99.** Nearest integer value, halfway cases away from zero, independent of current rounding direction.

round(-2.5) gives -3.

### `lround` — Round with halfway away from zero and return long {#operation-lround}

```c
long lround(double x);
```

**Since C99.** Round with halfway away from zero and return long. Requires a representable result.

lround(2.5) gives 3.

### `llround` — Like lround, returning long long {#operation-llround}

```c
long long llround(double x);
```

**Since C99.** Like lround, returning long long.

llround(-2.5) gives -3.

### `trunc` — Discard fractional digits toward zero, returning a floating value {#operation-trunc}

```c
double trunc(double x);
```

**Since C99.** Discard fractional digits toward zero, returning a floating value.

trunc(-2.7) gives -2.

### `fmod` — Remainder after truncating x/y toward zero; nonzero result has x's sign {#operation-fmod}

```c
double fmod(double x, double y);
```

**Since C90.** Remainder after truncating x/y toward zero; nonzero result has x's sign. A zero divisor is invalid.

fmod(-5.0, 3.0) gives -2.

### `remainder` — Remainder using the nearest integer quotient, with ties to even {#operation-remainder}

```c
double remainder(double x, double y);
```

**Since C99.** Remainder using the nearest integer quotient, with ties to even. Not the same operation as fmod.

remainder(5.0, 3.0) gives -1.

### `remquo` — Compute remainder and store the sign and at least low three bits of its integer quotient {#operation-remquo}

```c
double remquo(double x, double y, int *quotient);
```

**Since C99.** Compute remainder and store the sign and at least low three bits of its integer quotient.

remquo(5.0, 3.0, &q) gives -1 and quotient information for 2.

### `copysign` — Return a value with the first operand's magnitude and second operand's sign, including signed zero {#operation-copysign}

```c
double copysign(double magnitude, double sign);
```

**Since C99.** Return a value with the first operand's magnitude and second operand's sign, including signed zero.

copysign(2.0, -0.0) gives -2.

### `nan` — Construct a quiet NaN when supported; the tag's payload interpretation is implementation-defined {#operation-nan}

```c
double nan(const char *tag);
```

**Since C99.** Construct a quiet NaN when supported; the tag's payload interpretation is implementation-defined.

nan("") requests an implementation-selected quiet NaN.

### `nextafter` — Next representable double after from in the direction of toward, unless already equal {#operation-nextafter}

```c
double nextafter(double from, double toward);
```

**Since C99.** Next representable double after from in the direction of toward, unless already equal.

nextafter(1.0, 2.0) is just above 1 on ordinary binary targets.

### `nexttoward` — Like nextafter, but retain long-double precision when deciding direction {#operation-nexttoward}

```c
double nexttoward(double from, long double toward);
```

**Since C99.** Like nextafter, but retain long-double precision when deciding direction.

Use when toward cannot be represented as double without losing the direction.

### `fdim` — Positive difference: x-y when x>y, otherwise positive zero, with NaN rules {#operation-fdim}

```c
double fdim(double x, double y);
```

**Since C99.** Positive difference: x-y when x>y, otherwise positive zero, with NaN rules.

fdim(2.0, 5.0) gives 0.

### `fmax` — Maximum numeric value; one NaN and one number yield the number {#operation-fmax}

```c
double fmax(double x, double y);
```

**Since C99.** Maximum numeric value; one NaN and one number yield the number.

fmax(2.0, 5.0) gives 5.

### `fmin` — Minimum numeric value; one NaN and one number yield the number {#operation-fmin}

```c
double fmin(double x, double y);
```

**Since C99.** Minimum numeric value; one NaN and one number yield the number.

fmin(2.0, 5.0) gives 2.

### `fma` — Compute x*y+z with one final rounding as if the intermediate product were exact {#operation-fma}

```c
double fma(double x, double y, double z);
```

**Since C99.** Compute x*y+z with one final rounding as if the intermediate product were exact.

fma(2.0, 3.0, 4.0) gives 10; useful for accuracy-sensitive arithmetic.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `acos`, `asin`, `atan`, `atan2`, `cos`, `sin`, `tan`, `cosh`, `sinh`, `tanh`, `exp`, `frexp`, `ldexp`, `log`, `log10`, `modf`, `pow`, `sqrt`, `ceil`, `fabs`, `floor`, `fmod` | C90 | Core real-number mathematics, decomposition, and rounding. |
| `acosh`, `asinh`, `atanh`, `exp2`, `expm1`, `ilogb`, `log1p`, `log2`, `logb`, `scalbn`, `scalbln`, `cbrt`, `hypot`, `erf`, `erfc`, `lgamma`, `tgamma`, `nearbyint`, `rint`, `lrint`, `llrint`, `round`, `lround`, `llround`, `trunc`, `remainder`, `remquo`, `copysign`, `nan`, `nextafter`, `nexttoward`, `fdim`, `fmax`, `fmin`, `fma` | C99 | Additional real-number mathematics with double inputs/results except documented integer results/output parameters. |
| `fpclassify`, `isfinite`, `isinf`, `isnan`, `isnormal`, `signbit` | C99 | Classify real floating values without treating every value as ordinary finite data. |
| `isgreater`, `isgreaterequal`, `isless`, `islessequal`, `islessgreater`, `isunordered` | C99 | Compare real values without ordinary relational invalid exceptions for NaNs. |
| `float_t`, `double_t`, `HUGE_VAL`, `HUGE_VALF`, `HUGE_VALL`, `INFINITY`, `NAN`, `FP_INFINITE`, `FP_NAN`, `FP_NORMAL`, `FP_SUBNORMAL`, `FP_ZERO`, `FP_FAST_FMA`, `FP_FAST_FMAF`, `FP_FAST_FMAL`, `FP_ILOGB0`, `FP_ILOGBNAN`, `math_errhandling`, `MATH_ERRNO`, `MATH_ERREXCEPT` | C99 | Evaluation types, special-value/result macros, and math error-reporting indicators. |
| `acosf`, `acosl` | C99 | Float and long-double variants of acos. |
| `asinf`, `asinl` | C99 | Float and long-double variants of asin. |
| `atanf`, `atanl` | C99 | Float and long-double variants of atan. |
| `atan2f`, `atan2l` | C99 | Float and long-double variants of atan2. |
| `cosf`, `cosl` | C99 | Float and long-double variants of cos. |
| `sinf`, `sinl` | C99 | Float and long-double variants of sin. |
| `tanf`, `tanl` | C99 | Float and long-double variants of tan. |
| `coshf`, `coshl` | C99 | Float and long-double variants of cosh. |
| `sinhf`, `sinhl` | C99 | Float and long-double variants of sinh. |
| `tanhf`, `tanhl` | C99 | Float and long-double variants of tanh. |
| `expf`, `expl` | C99 | Float and long-double variants of exp. |
| `frexpf`, `frexpl` | C99 | Float and long-double variants of frexp. |
| `ldexpf`, `ldexpl` | C99 | Float and long-double variants of ldexp. |
| `logf`, `logl` | C99 | Float and long-double variants of log. |
| `log10f`, `log10l` | C99 | Float and long-double variants of log10. |
| `modff`, `modfl` | C99 | Float and long-double variants of modf. |
| `powf`, `powl` | C99 | Float and long-double variants of pow. |
| `sqrtf`, `sqrtl` | C99 | Float and long-double variants of sqrt. |
| `ceilf`, `ceill` | C99 | Float and long-double variants of ceil. |
| `fabsf`, `fabsl` | C99 | Float and long-double variants of fabs. |
| `floorf`, `floorl` | C99 | Float and long-double variants of floor. |
| `fmodf`, `fmodl` | C99 | Float and long-double variants of fmod. |
| `acoshf`, `acoshl` | C99 | Float and long-double variants of acosh. |
| `asinhf`, `asinhl` | C99 | Float and long-double variants of asinh. |
| `atanhf`, `atanhl` | C99 | Float and long-double variants of atanh. |
| `exp2f`, `exp2l` | C99 | Float and long-double variants of exp2. |
| `expm1f`, `expm1l` | C99 | Float and long-double variants of expm1. |
| `ilogbf`, `ilogbl` | C99 | Float and long-double variants of ilogb. |
| `log1pf`, `log1pl` | C99 | Float and long-double variants of log1p. |
| `log2f`, `log2l` | C99 | Float and long-double variants of log2. |
| `logbf`, `logbl` | C99 | Float and long-double variants of logb. |
| `scalbnf`, `scalbnl` | C99 | Float and long-double variants of scalbn. |
| `scalblnf`, `scalblnl` | C99 | Float and long-double variants of scalbln. |
| `cbrtf`, `cbrtl` | C99 | Float and long-double variants of cbrt. |
| `hypotf`, `hypotl` | C99 | Float and long-double variants of hypot. |
| `erff`, `erfl` | C99 | Float and long-double variants of erf. |
| `erfcf`, `erfcl` | C99 | Float and long-double variants of erfc. |
| `lgammaf`, `lgammal` | C99 | Float and long-double variants of lgamma. |
| `tgammaf`, `tgammal` | C99 | Float and long-double variants of tgamma. |
| `nearbyintf`, `nearbyintl` | C99 | Float and long-double variants of nearbyint. |
| `rintf`, `rintl` | C99 | Float and long-double variants of rint. |
| `lrintf`, `lrintl` | C99 | Float and long-double variants of lrint. |
| `llrintf`, `llrintl` | C99 | Float and long-double variants of llrint. |
| `roundf`, `roundl` | C99 | Float and long-double variants of round. |
| `lroundf`, `lroundl` | C99 | Float and long-double variants of lround. |
| `llroundf`, `llroundl` | C99 | Float and long-double variants of llround. |
| `truncf`, `truncl` | C99 | Float and long-double variants of trunc. |
| `remainderf`, `remainderl` | C99 | Float and long-double variants of remainder. |
| `remquof`, `remquol` | C99 | Float and long-double variants of remquo. |
| `copysignf`, `copysignl` | C99 | Float and long-double variants of copysign. |
| `nanf`, `nanl` | C99 | Float and long-double variants of nan. |
| `nextafterf`, `nextafterl` | C99 | Float and long-double variants of nextafter. |
| `nexttowardf`, `nexttowardl` | C99 | Float and long-double variants of nexttoward. |
| `fdimf`, `fdiml` | C99 | Float and long-double variants of fdim. |
| `fmaxf`, `fmaxl` | C99 | Float and long-double variants of fmax. |
| `fminf`, `fminl` | C99 | Float and long-double variants of fmin. |
| `fmaf`, `fmal` | C99 | Float and long-double variants of fma. |

### `acos`, `asin`, `atan`, `atan2`, `cos`, `sin`, `tan`, `cosh`, `sinh`, `tanh`, `exp`, `frexp`, `ldexp`, `log`, `log10`, `modf`, `pow`, `sqrt`, `ceil`, `fabs`, `floor`, `fmod` {#ref-acos}

Core real-number mathematics, decomposition, and rounding. The unsuffixed functions use double. atan2(y,x) considers both signs and handles quadrants; pow has domain restrictions, including many negative-base/nonintegral-exponent cases. frexp/modf write through output pointers. fmod has the numerator's sign and is not Euclidean modulo. Consult each operation's domain; error handling is described below.

### `acosh`, `asinh`, `atanh`, `exp2`, `expm1`, `ilogb`, `log1p`, `log2`, `logb`, `scalbn`, `scalbln`, `cbrt`, `hypot`, `erf`, `erfc`, `lgamma`, `tgamma`, `nearbyint`, `rint`, `lrint`, `llrint`, `round`, `lround`, `llround`, `trunc`, `remainder`, `remquo`, `copysign`, `nan`, `nextafter`, `nexttoward`, `fdim`, `fmax`, `fmin`, `fma` {#ref-acosh}

Additional real-number mathematics with double inputs/results except documented integer results/output parameters. log1p/expm1 preserve accuracy near zero; hypot avoids undue intermediate overflow; cbrt accepts negative values. round rounds halfway away from zero; rint/nearbyint follow the current rounding mode. Integer-returning rounding functions require a representable result. remainder uses nearest-integer quotient, unlike fmod; remquo also writes quotient bits. fma performs one final rounding of a*b+c. nexttoward's second parameter is long double. fmin/fmax handle a single NaN by returning the numeric argument.

### `fpclassify`, `isfinite`, `isinf`, `isnan`, `isnormal`, `signbit` {#ref-fpclassify}

Classify real floating values without treating every value as ordinary finite data. Classification uses FP_NAN, FP_INFINITE, FP_ZERO, FP_SUBNORMAL, or FP_NORMAL. Predicate results are zero/nonzero. signbit can detect negative zero, unlike x<0. These are macros with special type behavior.

### `isgreater`, `isgreaterequal`, `isless`, `islessequal`, `islessgreater`, `isunordered` {#ref-isgreater}

Compare real values without ordinary relational invalid exceptions for NaNs. Return zero/nonzero. isunordered is true when at least one argument is NaN. These do not provide a total ordering suitable for all sorting uses without an explicit NaN policy.

### `float_t`, `double_t`, `HUGE_VAL`, `HUGE_VALF`, `HUGE_VALL`, `INFINITY`, `NAN`, `FP_INFINITE`, `FP_NAN`, `FP_NORMAL`, `FP_SUBNORMAL`, `FP_ZERO`, `FP_FAST_FMA`, `FP_FAST_FMAF`, `FP_FAST_FMAL`, `FP_ILOGB0`, `FP_ILOGBNAN`, `math_errhandling`, `MATH_ERRNO`, `MATH_ERREXCEPT` {#ref-float-t}

Evaluation types, special-value/result macros, and math error-reporting indicators. HUGE_VAL exists since C90. Some macros are conditional. Check math_errhandling to determine whether errno and/or floating exception flags are used; do not assume both mechanisms always report every case. M_PI is not ISO C99.

### `acosf`, `acosl` {#ref-acosf}

Float and long-double variants of acos. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `asinf`, `asinl` {#ref-asinf}

Float and long-double variants of asin. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `atanf`, `atanl` {#ref-atanf}

Float and long-double variants of atan. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `atan2f`, `atan2l` {#ref-atan2f}

Float and long-double variants of atan2. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `cosf`, `cosl` {#ref-cosf}

Float and long-double variants of cos. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `sinf`, `sinl` {#ref-sinf}

Float and long-double variants of sin. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `tanf`, `tanl` {#ref-tanf}

Float and long-double variants of tan. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `coshf`, `coshl` {#ref-coshf}

Float and long-double variants of cosh. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `sinhf`, `sinhl` {#ref-sinhf}

Float and long-double variants of sinh. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `tanhf`, `tanhl` {#ref-tanhf}

Float and long-double variants of tanh. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `expf`, `expl` {#ref-expf}

Float and long-double variants of exp. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `frexpf`, `frexpl` {#ref-frexpf}

Float and long-double variants of frexp. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `ldexpf`, `ldexpl` {#ref-ldexpf}

Float and long-double variants of ldexp. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `logf`, `logl` {#ref-logf}

Float and long-double variants of log. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `log10f`, `log10l` {#ref-log10f}

Float and long-double variants of log10. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `modff`, `modfl` {#ref-modff}

Float and long-double variants of modf. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `powf`, `powl` {#ref-powf}

Float and long-double variants of pow. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `sqrtf`, `sqrtl` {#ref-sqrtf}

Float and long-double variants of sqrt. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `ceilf`, `ceill` {#ref-ceilf}

Float and long-double variants of ceil. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `fabsf`, `fabsl` {#ref-fabsf}

Float and long-double variants of fabs. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `floorf`, `floorl` {#ref-floorf}

Float and long-double variants of floor. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `fmodf`, `fmodl` {#ref-fmodf}

Float and long-double variants of fmod. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `acoshf`, `acoshl` {#ref-acoshf}

Float and long-double variants of acosh. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `asinhf`, `asinhl` {#ref-asinhf}

Float and long-double variants of asinh. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `atanhf`, `atanhl` {#ref-atanhf}

Float and long-double variants of atanh. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `exp2f`, `exp2l` {#ref-exp2f}

Float and long-double variants of exp2. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `expm1f`, `expm1l` {#ref-expm1f}

Float and long-double variants of expm1. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `ilogbf`, `ilogbl` {#ref-ilogbf}

Float and long-double variants of ilogb. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `log1pf`, `log1pl` {#ref-log1pf}

Float and long-double variants of log1p. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `log2f`, `log2l` {#ref-log2f}

Float and long-double variants of log2. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `logbf`, `logbl` {#ref-logbf}

Float and long-double variants of logb. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `scalbnf`, `scalbnl` {#ref-scalbnf}

Float and long-double variants of scalbn. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `scalblnf`, `scalblnl` {#ref-scalblnf}

Float and long-double variants of scalbln. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `cbrtf`, `cbrtl` {#ref-cbrtf}

Float and long-double variants of cbrt. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `hypotf`, `hypotl` {#ref-hypotf}

Float and long-double variants of hypot. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `erff`, `erfl` {#ref-erff}

Float and long-double variants of erf. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `erfcf`, `erfcl` {#ref-erfcf}

Float and long-double variants of erfc. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `lgammaf`, `lgammal` {#ref-lgammaf}

Float and long-double variants of lgamma. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `tgammaf`, `tgammal` {#ref-tgammaf}

Float and long-double variants of tgamma. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `nearbyintf`, `nearbyintl` {#ref-nearbyintf}

Float and long-double variants of nearbyint. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `rintf`, `rintl` {#ref-rintf}

Float and long-double variants of rint. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `lrintf`, `lrintl` {#ref-lrintf}

Float and long-double variants of lrint. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `llrintf`, `llrintl` {#ref-llrintf}

Float and long-double variants of llrint. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `roundf`, `roundl` {#ref-roundf}

Float and long-double variants of round. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `lroundf`, `lroundl` {#ref-lroundf}

Float and long-double variants of lround. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `llroundf`, `llroundl` {#ref-llroundf}

Float and long-double variants of llround. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `truncf`, `truncl` {#ref-truncf}

Float and long-double variants of trunc. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `remainderf`, `remainderl` {#ref-remainderf}

Float and long-double variants of remainder. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `remquof`, `remquol` {#ref-remquof}

Float and long-double variants of remquo. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `copysignf`, `copysignl` {#ref-copysignf}

Float and long-double variants of copysign. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `nanf`, `nanl` {#ref-nanf}

Float and long-double variants of nan. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `nextafterf`, `nextafterl` {#ref-nextafterf}

Float and long-double variants of nextafter. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `nexttowardf`, `nexttowardl` {#ref-nexttowardf}

Float and long-double variants of nexttoward. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `fdimf`, `fdiml` {#ref-fdimf}

Float and long-double variants of fdim. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `fmaxf`, `fmaxl` {#ref-fmaxf}

Float and long-double variants of fmax. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `fminf`, `fminl` {#ref-fminf}

Float and long-double variants of fmin. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

### `fmaf`, `fmal` {#ref-fmaf}

Float and long-double variants of fma. The f suffix selects float arguments/results and l selects long double, except fixed-type parameters and integer return types retain their specified types. The domain and error considerations follow the base operation. Use the matching precision rather than narrowing unnecessarily.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
