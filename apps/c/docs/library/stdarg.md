# `<stdarg.h>` — Variadic arguments

**Available since C90.** Traverse arguments in a variadic function. The caller and callee must agree on the number and promoted types.

## A typed agreement: a count followed by ints

```c [variadic.c]
#include <stdarg.h>
#include <stdio.h>

static long sum_ints(int count, ...)
{
    va_list arguments;
    va_start(arguments, count);
    long total = 0;
    for (int i = 0; i < count; ++i) total += va_arg(arguments, int);
    va_end(arguments);
    return total;
}

int main(void)
{
    printf("%ld\n", sum_ints(3, 10, 20, 30));
    return 0;
}
```

Output: `60`. The contract also requires a nonnegative count and a representable sum. `sum_ints(3, 10, 20)` is not a recoverable missing-argument error; the function cannot discover that you omitted an argument. Prefer an array plus a length when the values are homogeneous.

## Copy a list for two-pass formatting

For a formatted allocation, start a list, `va_copy` it, use one traversal with `vsnprintf(NULL, 0, ...)` to measure, then another to write after checked allocation. Match both lists with `va_end`, check negative results, and guard `length + 1` against overflow. The copy is necessary even on systems where assigning va_list appears to work.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `va_list`, `va_start`, `va_arg`, `va_end` | C90 | Initialize, traverse, and finish a variable argument list. |
| `va_copy` | C99 | Make an independent traversal state for an argument list. |

### `va_list`, `va_start`, `va_arg`, `va_end` {#ref-va-list}

Initialize, traverse, and finish a variable argument list. In C99, va_start takes the list and the last named parameter. Every successful start/copy must be matched with va_end in the same function. va_arg must request the actual promoted type: float arrives as double, and small integers generally arrive as int. Reading beyond the arguments or requesting an incompatible type is undefined behavior, apart from narrowly specified exceptions.

### `va_copy` {#ref-va-copy}

Make an independent traversal state for an argument list. Use instead of assignment: va_list may be an array or otherwise nontrivially represented. Call va_end on the copied list. Functions consuming a va_list can leave its state indeterminate for the caller; make a copy first when needed.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
