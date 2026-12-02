# `<stdnoreturn.h>` — No-return functions

**Available since C11.** Communicate that a function will not return control to its caller.

::: warning Beyond C99
Select the stated C version and check your implementation. This header is not part of ISO C99.
:::

## A terminating error helper

```c [no-return.c]
/* std: c11 */
#include <stdio.h>
#include <stdlib.h>
#include <stdnoreturn.h>

noreturn static void fatal(const char *message)
{
    fputs(message, stderr);
    fputc('\n', stderr);
    exit(EXIT_FAILURE);
}

int main(void)
{
    fatal("Example fatal error");
}
```

It writes a diagnostic and exits unsuccessfully. In reusable code, returning an error to the caller is often more flexible. In C99, omit the specifier or use a clearly documented GCC attribute when necessary.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `noreturn` | C11 | Macro expanding to the _Noreturn function specifier in C11/C17. |

### `noreturn` {#ref-noreturn}

Macro expanding to the _Noreturn function specifier in C11/C17. If a function declared this way actually returns, behavior is undefined. A no-return function may terminate, loop forever, or perform a valid longjmp. The spelling is deprecated in C23 in favor of [[noreturn]].

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
