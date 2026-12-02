# Constant expressions & conversions

A value known to the programmer is not automatically a constant expression under C's rules. These rules decide where you can use an expression, while conversion rules decide the types and values involved in evaluating it.

## C99 const is different from a compile-time integer constant

```c [constant-expressions.c]
#include <stdio.h>

#define ROWS 3
enum { COLUMNS = 4 };
static int table[ROWS][COLUMNS];

int main(void)
{
    const int count = 5;
    int local[count];
    for (int i = 0; i < count; ++i) local[i] = i;
    table[0][0] = 42;
    printf("table=%zu local=%zu value=%d\n",
           sizeof table / sizeof table[0], sizeof local / sizeof local[0], table[0][0]);
    return 0;
}
```

Output: `table=3 local=5 value=42`. ROWS expands to an integer constant and COLUMNS is an enumeration constant. `count` is a const-qualified object, so the local array is a VLA under C99's rules even if GCC can optimize its storage. The same object name cannot be used as an ordinary file-scope array bound or case label requiring an integer constant expression.

## Different contexts have different requirements

| Context | Examples and restrictions |
| --- | --- |
| Integer constant expression | Integer/character/enumeration constants, permitted casts, and sizeof results not involving a VLA; detailed operand restrictions apply. |
| Case label, bit-field width, enumeration value | Require suitable integer constant expressions, with additional range/value rules. |
| Static arithmetic initialization | Can use arithmetic constant expressions such as `1.0 / 4.0`; not arbitrary function calls. |
| Static pointer initialization | Can use a null pointer constant or permitted address constant, including specified constant offsets. |
| Preprocessor #if | Has its own integer preprocessing rules; cannot evaluate sizeof or see ordinary enum declarations. |

Do not confuse an optimizer's ability to fold an expression with permission to use it in a syntax position. C23 adds constexpr; that does not change C99's rules.

## Promotions happen before many operations

Small integer types and applicable bit-fields undergo integer promotions. If int can represent every value, they promote to int; otherwise to unsigned int. Thus an unsigned char does not necessarily remain unsigned during a calculation. Shifts promote operands too.

For mixed integer arithmetic after promotion:

1. If types match, that is the arithmetic type.
2. If both are signed or both unsigned, the higher-ranked type wins.
3. If the unsigned type has at least the signed type's rank, convert to that unsigned type.
4. Otherwise use the signed type if it can represent the unsigned type's entire range.
5. If it cannot, use the unsigned type corresponding to the signed type.

Rank is defined by the language, not merely by sizeof. Floating operands introduce the floating usual-arithmetic-conversion rules; complex operands additionally affect the result's real/complex domain.

## Check signs and ranges before narrowing

```c [conversion-check.c]
#include <limits.h>
#include <stddef.h>
#include <stdint.h>
#include <stdio.h>

static int size_to_int(size_t size, int *result)
{
    if ((uintmax_t)size > (uintmax_t)INT_MAX) return 0;
    *result = (int)size;
    return 1;
}

int main(void)
{
    int result;
    if (size_to_int(42, &result)) printf("%d\n", result);
    int index = -1;
    size_t length = 10;
    if (index >= 0 && (size_t)index < length) puts("Inside the array");
    else puts("Outside the array");
    return 0;
}
```

Output: `42` then `Outside the array`. Comparing through uintmax_t preserves both nonnegative ranges even when size_t and int have unusual relative widths. Checking index >= 0 before the size_t conversion preserves the application's meaning for negative values.

| Conversion | C99 result |
| --- | --- |
| Integer to an unsigned integer type | Reduction modulo one more than that type's maximum. |
| Integer to signed type, value representable | Same value. |
| Integer to signed type, value not representable | Implementation-defined result or an implementation-defined signal. |
| Finite floating value to integer | Fraction discarded; outside the representable integral range is undefined behavior, with separate rules for _Bool. |
| Scalar to _Bool | Zero if it compares equal to zero, otherwise one. |
| Object pointer to void * and back | Round-trip to the original object pointer type preserves equality; access still needs a live correctly typed object. |

A cast requests a conversion. It does not validate a value, fix an incompatible callback, extend a lifetime, or make unrelated pointed-to storage safe to access.

## sizeof and variable-length types

```c [sizeof-expression.c]
#include <stddef.h>
#include <stdio.h>

static void show_size(size_t count)
{
    int values[count];
    int number = 10;
    size_t fixed = sizeof number++;
    printf("elements=%zu number=%d int-bytes=%zu\n",
           sizeof values / sizeof values[0], number, fixed);
}

int main(void)
{
    show_size(3);
    return 0;
}
```

The number remains 10 because the non-VLA operand `number++` is not evaluated. A VLA's size is determined at runtime; expressions needed to determine variably modified sizes can be evaluated. Keep side effects out of sizeof bounds so this distinction does not surprise a reader. sizeof yields size_t, counts C bytes, and does not accept a function, bit-field, or incomplete type.

[Operators](./operators) · [Integer limits](../library/limits) · [C99 §6.3 and §6.6](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1256.pdf)
