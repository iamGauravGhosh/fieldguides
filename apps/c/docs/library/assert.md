# `<assert.h>` — Assertions

**Available since C90.** Express internal assumptions while developing. An assertion is not validation for external input.

## Check an internal invariant

```c [assertions.c]
#include <assert.h>
#include <stddef.h>
#include <stdio.h>

static int first(const int *values, size_t count)
{
    assert(values != NULL);
    assert(count > 0);
    return values[0];
}

int main(void)
{
    int values[] = { 42 };
    printf("%d\n", first(values, 1));
    return 0;
}
```

Output: `42`. This function assumes the caller honors its contract in release builds too. Compile with `-DNDEBUG` only when removing these checks is appropriate. Use ordinary `if` statements for invalid user input and recoverable failures.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `assert` | C90 | Abort with a diagnostic if an enabled assertion's scalar expression compares equal to zero. |
| `static_assert` | C11 | Compatibility macro for _Static_assert in C11/C17. |

### `assert` {#ref-assert}

Abort with a diagnostic if an enabled assertion's scalar expression compares equal to zero. Includes source information and terminates via abort when it fails. Defining NDEBUG before including the header removes evaluation entirely. Therefore never put necessary side effects inside assert.

### `static_assert` {#ref-static-assert}

Compatibility macro for _Static_assert in C11/C17. A compile-time check, not a runtime expression. In C23 static_assert is a keyword and does not need this macro. For C99, validate assumptions through design and implementation-specific checks when needed.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
