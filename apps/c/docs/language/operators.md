# Operators & conversions

An operator combines values to form an expression. C's implicit conversions are convenient, but they can change the type before a calculation even begins.

## The common operators

| Category | Operators | Notes |
| --- | --- | --- |
| Arithmetic | `+ - * / %` | Integer division truncates toward zero in C99; remainder is for integers. |
| Comparison | `< <= > >= == !=` | Result is `int` zero or one. Use `==` to compare; `=` assigns. |
| Logic | `! &&` and logical OR | Short-circuit: the right operand is evaluated only if necessary. |
| Bit operations | `~ & ^` and bitwise OR, `<< >>` | Prefer unsigned operands. Check the shift count. |
| Update | `= += -= *= /= %= ++ --` | Keep updates in separate statements when readability benefits. |
| Conditional | `condition ? a : b` | Evaluates exactly one of `a` or `b`, after testing the condition. |
| Other | `sizeof`, cast, comma, address `&`, dereference `*`, `[]`, `.`, `->` | `sizeof` usually does not evaluate its operand; VLA types can be an exception. |

## Integer division and explicit conversion

```c [arithmetic.c]
#include <stdio.h>

int main(void)
{
    int a = 7, b = 2;
    printf("integer: %d\n", a / b);
    printf("fraction: %.1f\n", (double)a / b);
    printf("negative: %d, remainder: %d\n", -7 / 2, -7 % 2);
    return 0;
}
```

Output:

```text
integer: 3
fraction: 3.5
negative: -3, remainder: -1
```

Casting the **result** of `a / b` cannot restore the discarded fraction. Convert an operand first.

## Promotions and mixed signs

Small integer types usually promote to `int`. The usual arithmetic conversions then find a common type. Mixing `int` and `unsigned int` can turn the signed operand into unsigned. For example, `-1 < 1U` is false. Compare quantities of compatible meaning and range rather than scattering casts until warnings disappear.

A conversion to unsigned reduces the value modulo its range. A conversion to a signed type outside its range produces an implementation-defined result or raises an implementation-defined signal in C99. A floating-to-integer conversion discards the fractional part and has undefined behavior if the integral value is outside the destination range (with the standard's special rule for `_Bool`). Validate before converting. See [constant expressions and conversions](./constants) for promotions and narrowing checks.

## Bounds and bit masks

```c [flags.c]
#include <stdio.h>

int main(void)
{
    enum { READ = 1U << 0, WRITE = 1U << 1, EXECUTE = 1U << 2 };
    unsigned permissions = READ | WRITE;
    permissions &= ~(unsigned)WRITE;
    printf("read=%d write=%d\n", (permissions & READ) != 0,
           (permissions & WRITE) != 0);
    return 0;
}
```

Output: `read=1 write=0`. A shift count must be nonnegative and smaller than the width of the promoted left operand. Signed left shifts have extra restrictions; unsigned values avoid many of them. Right-shifting a negative signed number is implementation-defined in C99.

## Precedence is not evaluation order

Multiplication binds more tightly than addition, but that does not tell you which function call runs first. Function argument evaluation order is unspecified in C99. `f(i++, i++)` has undefined behavior because the modifications are unsequenced. Use separate statements. Parentheses change grouping; they do not impose sequencing between arguments.

`&&`, logical OR, the comma **operator**, and `?:` provide sequencing where specified. Commas separating function arguments are not the comma operator. See [undefined behavior](../learn/undefined-behavior).

## Complete precedence table

Rows run from tightest to loosest binding. Associativity determines grouping within a level, not the chronological order of operand evaluation.

| Level | Operators | Grouping |
| --- | --- | --- |
| Postfix | Calls `()`, subscripts `[]`, member `.`, member through pointer `->`, postfix `++ --`, C99 compound literals | Left to right |
| Unary and cast | Prefix `++ --`, unary `+ -`, `! ~`, dereference `*`, address `&`, sizeof, casts | Right to left |
| Multiplicative | `* / %` | Left to right |
| Additive | `+ -` | Left to right |
| Shift | `<< >>` | Left to right |
| Relational | `< <= > >=` | Left to right |
| Equality | `== !=` | Left to right |
| Bitwise AND | `&` | Left to right |
| Bitwise XOR | `^` | Left to right |
| Bitwise OR | `\|` | Left to right |
| Logical AND | `&&` | Left to right |
| Logical OR | `\|\|` | Left to right |
| Conditional | `?:` | Right to left; the middle operand is parsed as an expression |
| Assignment | `= += -= *= /= %= <<= >>= &= ^= \|=` | Right to left; additional grammar/lvalue constraints apply |
| Comma | `,` | Left to right |

`flags & mask == 0` groups as `flags & (mask == 0)`. Write `(flags & mask) == 0` for the intended bit test. Relational comparisons do not chain mathematically: use `low < x && x < high`, rather than `low < x < high`.

## Lvalues and expressions that produce a value

An lvalue designates an object, but not every lvalue is modifiable: arrays and const objects are examples. Most uses of an object expression convert it to its stored value; address-taking and sizeof have important exceptions. Array expressions usually convert to pointers except in specified contexts such as sizeof, unary &, and string-literal array initialization. Function designators usually convert to function pointers.

Assignment and the comma operator produce values but not lvalues in C. A conditional expression is also not an lvalue in ISO C99. Do not assume a C++ or GNU extension's accepted assignment target is portable C.

```c [comma-expression.c]
#include <stdio.h>

int main(void)
{
    int count = 0;
    int result = (++count, count * 10);
    printf("count=%d result=%d\n", count, result);
    return 0;
}
```

Output: `count=1 result=10`. Here the comma operator completes the left operand before evaluating the right, and the result is the right operand's value. Separate statements are usually clearer. Commas between printf arguments do not provide this sequencing.
