# `<stdckdint.h>` — Checked integers

**Available since C23.** Detect integer arithmetic results that do not fit the destination type without first causing signed-overflow undefined behavior.

::: warning Beyond C99
Select the stated C version and check your implementation. This header is not part of ISO C99.
:::

## Reject an unrepresentable result

```c [checked.c]
/* std: c23 */
#include <limits.h>
#include <stdckdint.h>
#include <stdio.h>

int main(void)
{
    int answer;
    if (ckd_add(&answer, INT_MAX, 1)) puts("Addition rejected");
    if (!ckd_mul(&answer, 6, 7)) printf("%d\n", answer);
    return 0;
}
```

Output: `Addition rejected` then `42`. C99 alternatives are explicit precondition checks (see [limits](./limits)) or GCC's [overflow builtins](../gcc/extensions). For allocations, you must also validate application-level limits even when arithmetic itself fits.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `ckd_add`, `ckd_sub`, `ckd_mul`, `__STDC_VERSION_STDCKDINT_H__` | C23 | Checked addition, subtraction, and multiplication, plus the header version macro. |

### `ckd_add`, `ckd_sub`, `ckd_mul`, `__STDC_VERSION_STDCKDINT_H__` {#ref-ckd-add}

Checked addition, subtraction, and multiplication, plus the header version macro. The arithmetic macros take a result pointer followed by two operands, write a converted result, and return false when the mathematical result fits the destination type and true on overflow. Operand types can differ within the supported integer-type domain. Do not use the written result as a valid mathematical answer after overflow.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
