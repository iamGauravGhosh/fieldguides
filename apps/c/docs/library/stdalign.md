# `<stdalign.h>` — Alignment

**Available since C11.** Convenient C11 spellings for requesting and inspecting alignment.

::: warning Beyond C99
Select the stated C version and check your implementation. This header is not part of ISO C99.
:::

## Inspect a type's alignment

```c [alignof.c]
/* std: c11 */
#include <stdalign.h>
#include <stdio.h>

int main(void)
{
    alignas(double) unsigned char buffer[32];
    printf("double alignment=%zu, storage=%zu\n", alignof(double), sizeof buffer);
    return 0;
}
```

The numbers depend on the target. Providing an aligned character array does not bypass effective-type rules for accessing it. C99 has no standard alignas/alignof syntax; use ordinary typed objects and standard allocation, or isolate explicitly labeled compiler extensions.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `alignas`, `alignof`, `__alignas_is_defined`, `__alignof_is_defined` | C11 | Macros for _Alignas, _Alignof, and compatibility indicators in C11/C17. |

### `alignas`, `alignof`, `__alignas_is_defined`, `__alignof_is_defined` {#ref-alignas}

Macros for _Alignas, _Alignof, and compatibility indicators in C11/C17. alignas cannot weaken natural alignment; alignof accepts a type name in ISO C11. C23 makes alignas/alignof keywords and removes their macro role; compatibility indicators are deprecated. This header does not allocate aligned storage itself.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
