# `<setjmp.h>` — Nonlocal jumps

**Available since C90.** Return control to a saved point without following the normal chain of function returns. This is advanced control flow, not general exception safety.

## A minimal controlled jump

```c [nonlocal.c]
#include <setjmp.h>
#include <stdio.h>

static jmp_buf recovery;

static void stop_work(void)
{
    longjmp(recovery, 1);
}

int main(void)
{
    if (setjmp(recovery) == 0) {
        stop_work();
    } else {
        puts("Returned to the recovery point");
    }
    return 0;
}
```

Output: `Returned to the recovery point`. Prefer ordinary return codes for normal errors. This example intentionally avoids owning resources in skipped frames. Do not jump to an environment saved by a function that has already returned, or between threads.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `setjmp`, `jmp_buf` | C90 | Save a calling environment for a later nonlocal jump. |
| `longjmp` | C90 | Jump to a still-active saved environment. |

### `setjmp`, `jmp_buf` {#ref-setjmp}

Save a calling environment for a later nonlocal jump. setjmp initially returns 0; after longjmp it returns the supplied value, or 1 when that value was 0. It is a macro restricted to specified statement/condition contexts, such as `if (setjmp(env) == 0)`. Do not use it in an arbitrary initializer or expression.

### `longjmp` {#ref-longjmp}

Jump to a still-active saved environment. Never returns normally. The function containing the matching setjmp must still be active. Changed non-volatile automatic locals in that function have indeterminate values after the jump. Skipped frames do not run cleanup, so open resources can leak; jumping out of certain VLA scopes also requires care.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
