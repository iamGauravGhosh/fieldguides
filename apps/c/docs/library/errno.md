# `<errno.h>` — Error numbers

**Available since C90.** Obtain diagnostic information from operations that explicitly document errno behavior.

## Inspect a documented range error

```c [range-error.c]
#include <errno.h>
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    char *end;
    errno = 0;
    (void)strtol("999999999999999999999999999999999999999999999999999999999999", &end, 10);
    if (errno == ERANGE) puts("Outside long's range on ordinary GCC targets");
    return 0;
}
```

The exact range of `long` depends on the target. Setting `errno = 0` before `strtol` makes its documented range-error report distinguishable from an earlier error. See [stdlib](./stdlib) for all the other checks required for parsing.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `errno` | C90 | Access the implementation's modifiable error indicator. |
| `EDOM`, `ERANGE` | C90 | Error-number macros for mathematical domain/range errors. |
| `EILSEQ` | C95 | Error number for an invalid multibyte character sequence. |

### `errno` {#ref-errno}

Access the implementation's modifiable error indicator. It is an int lvalue macro. Successful calls need not clear it, so a nonzero value alone does not prove the last call failed. Save it before calling other library functions if you need its original value.

### `EDOM`, `ERANGE` {#ref-edom}

Error-number macros for mathematical domain/range errors. Use with documented error contracts such as strtol or math_errhandling. Numeric values are implementation-defined; compare to the macro rather than a literal.

### `EILSEQ` {#ref-eilseq}

Error number for an invalid multibyte character sequence. Conversion routines document when it is set. ISO C guarantees only a small core of error-number names; many familiar Unix error codes are POSIX extensions.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
