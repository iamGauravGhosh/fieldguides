# `<fenv.h>` — Floating environment

**Available since C99.** Inspect floating exception flags and, on supporting implementations, control rounding and environments.

## Manage an explicit exception flag

```c [floating-flags.c]
#include <fenv.h>
#include <stdio.h>

int main(void)
{
#ifdef FE_INVALID
    if (feclearexcept(FE_ALL_EXCEPT) != 0) return 1;
    if (feraiseexcept(FE_INVALID) != 0) return 1;
    puts(fetestexcept(FE_INVALID) ? "invalid flag is set" : "flag is clear");
#else
    puts("Invalid-operation flag not supported");
#endif
    return 0;
}
```

Link with `-lm` where needed. This intentionally raises a flag without performing an invalid arithmetic expression. On a normal non-trapping environment it prints `invalid flag is set`.

## Compiler interaction matters

ISO C specifies `#pragma STDC FENV_ACCESS ON` for code that observes or changes the floating environment, but GCC support for this pragma is limited. GCC's `-frounding-math` has documented limitations too. Do not assume a dynamically changed rounding mode affects every optimized expression. Avoid `-ffast-math` when NaNs, infinities, signed zero, or exception semantics matter. Test target-specific numerical requirements and consult [GCC optimization options](https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html).

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `feclearexcept`, `fetestexcept`, `feraiseexcept` | C99 | Clear, test, or raise supported floating-point exception flags. |
| `fegetexceptflag`, `fesetexceptflag`, `fexcept_t` | C99 | Save or restore selected exception status flags. |
| `fegetround`, `fesetround` | C99 | Get or set a supported rounding direction. |
| `fegetenv`, `fesetenv`, `feholdexcept`, `feupdateenv`, `fenv_t`, `FE_DFL_ENV` | C99 | Save/restore the environment, temporarily suppress traps where supported, and merge raised flags. |
| `FE_DIVBYZERO`, `FE_INEXACT`, `FE_INVALID`, `FE_OVERFLOW`, `FE_UNDERFLOW`, `FE_ALL_EXCEPT`, `FE_DOWNWARD`, `FE_TONEAREST`, `FE_TOWARDZERO`, `FE_UPWARD` | C99 | Supported exception and rounding macros. |

### `feclearexcept`, `fetestexcept`, `feraiseexcept` {#ref-feclearexcept}

Clear, test, or raise supported floating-point exception flags. feclearexcept/feraiseexcept return zero on success, nonzero otherwise. fetestexcept returns the bitwise subset of requested flags currently set. Exceptions are status indicators, not C++ exceptions or automatic error returns.

### `fegetexceptflag`, `fesetexceptflag`, `fexcept_t` {#ref-fegetexceptflag}

Save or restore selected exception status flags. Return zero on success. fexcept_t is an opaque representation to be obtained and used via these APIs, not a bit mask to invent yourself. fesetexceptflag changes status without raising exceptions as feraiseexcept does.

### `fegetround`, `fesetround` {#ref-fegetround}

Get or set a supported rounding direction. fegetround returns a direction macro or a negative value if unavailable; fesetround returns zero on success. The compiler must honor dynamic rounding for this to govern generated arithmetic.

### `fegetenv`, `fesetenv`, `feholdexcept`, `feupdateenv`, `fenv_t`, `FE_DFL_ENV` {#ref-fegetenv}

Save/restore the environment, temporarily suppress traps where supported, and merge raised flags. Return zero on success. feholdexcept saves the environment, clears flags, and establishes non-stop mode if available. feupdateenv restores the saved environment and then raises the flags accumulated in the interim.

### `FE_DIVBYZERO`, `FE_INEXACT`, `FE_INVALID`, `FE_OVERFLOW`, `FE_UNDERFLOW`, `FE_ALL_EXCEPT`, `FE_DOWNWARD`, `FE_TONEAREST`, `FE_TOWARDZERO`, `FE_UPWARD` {#ref-fe-divbyzero}

Supported exception and rounding macros. Individual macros are defined only for supported facilities. FE_ALL_EXCEPT combines supported exception masks. Support for IEC 60559 behavior and compiler pragmas must be checked rather than assumed.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
