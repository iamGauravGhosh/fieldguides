# Types & declarations

A type tells C which values an object can hold and which operations are meaningful. A declaration introduces a name and its type. **Initialize local variables before reading them.**

## Everyday types

| Type | Use | What to remember |
| --- | --- | --- |
| `char` | A byte or character unit | Signedness is implementation-defined. Use `unsigned char` for raw bytes. |
| `short`, `int`, `long`, `long long` | Signed whole numbers | Minimum ranges are guaranteed; exact widths are not. `long long` is C99. |
| `unsigned int` and relatives | Nonnegative arithmetic, bit masks | Arithmetic wraps modulo one more than the maximum. Conversion from a negative value can surprise you. |
| `float`, `double`, `long double` | Approximate real values | Decimal fractions like 0.1 are usually inexact in binary. |
| `_Bool` | Zero or one, since C99 | Include `<stdbool.h>` to use `bool`, `true`, and `false` in C99. |
| `void` | No value / unspecified pointed-to object type | A `void *` does not carry a size or the original type. |

`sizeof(char)` is always 1, but a C byte need not be 8 bits. `CHAR_BIT` in `<limits.h>` gives its width. The ordering of sizes is `char <= short <= int <= long <= long long`; equal sizes are allowed. Read [limits](../library/limits) and [fixed-width integers](../library/stdint).

## Declare, initialize, and name constants

```c [types.c]
#include <stdbool.h>
#include <stddef.h>
#include <stdio.h>

int main(void)
{
    int count = 12;
    double price = 2.5;
    bool in_stock = count > 0;
    const double tax_rate = 0.05;
    size_t bytes = sizeof count;
    printf("count=%d, total=%.2f, stock=%d, bytes=%zu\n",
           count, count * price * (1.0 + tax_rate), in_stock, bytes);
    return 0;
}
```

`const` prevents modification through that name; it does not make an ordinary C99 object an integer constant expression. Use an `enum` constant for small compile-time integer bounds, or a macro when required.

## Literals and suffixes

`42` is an integer constant. `42U` requests unsigned types; `42LL` requests `long long`; `3.5f` is `float`, while `3.5` is `double`. `0x2a` is hexadecimal and `052` is octal. Binary `0b101010` is C23 (also a GNU extension in earlier modes). Avoid accidental leading zeroes in decimal quantities.

`'A'` is an integer character constant of type `int` in C; `"A"` is an array containing `A` and a terminating zero. These are different objects and types.

## Qualifiers, aliases, and declarations

| Spelling | Meaning |
| --- | --- |
| `const int *p` | The pointed-to value cannot be changed through `p`. The pointer may change. |
| `int *const p = &x` | The pointer cannot change; the pointed-to value may. |
| `volatile int flag` | Accesses must follow volatile semantics. It is not synchronization. |
| `int *restrict p` | C99 aliasing promise for accesses in a block; see [object model](./object-model). |
| `typedef unsigned long counter_t;` | Another name for a type, not a distinct new type. See the [dedicated typedef guide](./typedef). |

Declare one pointer per statement so `int *a, b;` does not fool a reader into thinking `b` is a pointer.

Read [const, volatile, and restrict](./qualifiers) for qualifier placement and access rules, [initialization](./initialization) for starting values, and [constant expressions](./constants) for where compile-time values are required.

## C version notes

C90 requires declarations before statements in each block. C99 allows mixing declarations and statements, adds `_Bool`, `long long`, complex types, and variable-length arrays. C11 adds atomic types; C23 adds `typeof`, `nullptr`, inferred `auto` declarations, and `_BitInt`. See [versions](../gcc/standards) before using newer syntax.
