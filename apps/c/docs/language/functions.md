# Functions & interfaces

A function gives a name to a unit of work. C passes every argument **by value**: the function receives a copy. Passing a pointer copies the address, which lets the function access the original object.

## A value in, a value out

```c [functions.c]
#include <stdio.h>

static double rectangle_area(double width, double height)
{
    return width * height;
}

static void increment(int *value)
{
    ++*value;
}

int main(void)
{
    int visits = 2;
    increment(&visits);
    printf("area=%.1f visits=%d\n", rectangle_area(3.0, 4.0), visits);
    return 0;
}
```

Output: `area=12.0 visits=3`. The `increment` contract requires a valid pointer to a live, writable `int`. `static` at file scope keeps these names private to the source file.

## Prototypes and parameters

In C99, `int process(void);` declares no parameters. `int process();` leaves parameter types unspecified; it is not the same declaration. Always write prototypes and include your own header in the implementation so GCC can check consistency. C23 changes `()` to mean no parameters.

An array parameter is adjusted to a pointer. `void show(int values[10]);` does not pass an array by value and does not automatically check ten elements. Pass an explicit length. C99 `int values[static 10]` promises at least ten accessible elements; violating that promise is undefined behavior.

## Function pointers and callbacks

```c [callbacks.c]
#include <stdio.h>

static int twice(int value) { return value * 2; }
static int apply(int value, int (*operation)(int)) { return operation(value); }

int main(void)
{
    int (*transform)(int) = twice;
    printf("%d\n", apply(6, transform));
    return 0;
}
```

Output: `12`. The callback's function type must match. Calling through an incompatible function pointer type is undefined behavior; a cast does not repair it. ISO C does not guarantee conversions between object pointers and function pointers.

## Recursion, inline, and variadic functions

Recursion needs a terminating case and consumes implementation resources; deep input can exhaust the call stack. Iteration is often easier to bound.

C99 `inline` is about definition/linkage rules; it does not guarantee machine-code inlining. For small helpers in headers, `static inline` is usually the easiest correct pattern. External inline definitions have subtle rules and differ from GNU89 semantics; see [GCC's inline documentation](https://gcc.gnu.org/onlinedocs/gcc/Inline.html).

Variadic functions use `<stdarg.h>` and rely on an external agreement about argument types and counts. `float` promotes to `double`; small integer types promote. Prefer fixed interfaces until you need the flexibility. See [stdarg](../library/stdarg).

Read [typedef callbacks](./typedef#simplify-a-callback-declaration) and [headers and inline definitions](./modules) for complete interface patterns.

## A bounded recursive function

```c [recursion.c]
#include <stdio.h>

/* Requires n <= 20, so both the result and recursion depth are bounded. */
static unsigned long long factorial(unsigned n)
{
    if (n < 2) return 1;
    return n * factorial(n - 1);
}

int main(void)
{
    unsigned n = 5;
    if (n > 20) return 1;
    printf("%u! = %llu\n", n, factorial(n));
    return 0;
}
```

Output: `5! = 120`. The precondition ensures representability even with C99's minimum unsigned long long range. Do not generalize this example to unbounded user input or assume C guarantees tail-call optimization.

## Array-parameter contracts — C99 {#array-parameter-contracts-c99}

```c [array-parameter.c]
#include <stdio.h>

static int sum_four(const int values[static 4])
{
    return values[0] + values[1] + values[2] + values[3];
}

int main(void)
{
    const int values[] = { 1, 2, 3, 4 };
    printf("%d\n", sum_four(values));
    return 0;
}
```

Output: `10`. The function requires access to at least four elements and a representable sum; static in the parameter brackets is a minimum-access contract, not static storage duration or a runtime bounds check. A qualifier inside the brackets, such as `int values[const 4]`, qualifies the adjusted pointer parameter itself. A qualifier before the element type, such as const int, qualifies the elements accessed through it.
