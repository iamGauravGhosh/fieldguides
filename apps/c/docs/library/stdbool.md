# `<stdbool.h>` — Boolean values

**Available since C99.** Give C99 Boolean code familiar names.

## Name a condition

```c [boolean.c]
#include <stdbool.h>
#include <stdio.h>

int main(void)
{
    bool ready = true;
    bool empty = 0;
    printf("ready=%d empty=%d\n", ready, empty);
    return 0;
}
```

Output: `ready=1 empty=0`. Boolean arguments undergo integer promotion when passed to `printf`, so `%d` is appropriate. In C90, use `int` and document the zero/nonzero convention.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `bool`, `true`, `false`, `__bool_true_false_are_defined` | C99 | C99/C11/C17 macros for _Bool, 1, 0, and a compatibility indicator. |

### `bool`, `true`, `false`, `__bool_true_false_are_defined` {#ref-bool}

C99/C11/C17 macros for _Bool, 1, 0, and a compatibility indicator. Converting a scalar to _Bool produces 0 when it compares equal to zero and 1 otherwise. In C23 bool/true/false are keywords rather than these header macros; the compatibility indicator is deprecated.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
