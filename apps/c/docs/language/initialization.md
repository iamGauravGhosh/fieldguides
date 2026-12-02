# Initialization & compound literals

Initialization supplies an object's starting value. Assignment changes an existing object later. Their syntax and permitted operations differ, especially for arrays and aggregates.

## Scalars and omitted aggregate members

```c [initial-values.c]
#include <stdio.h>

struct settings { int retries; double delay; const char *name; };

int main(void)
{
    struct settings settings = { .retries = 3 };
    int values[4] = { 7 };
    printf("retries=%d delay=%.1f unnamed=%d\n", settings.retries,
           settings.delay, settings.name == NULL);
    printf("first=%d last=%d\n", values[0], values[3]);
    return 0;
}
```

Output: `retries=3 delay=0.0 unnamed=1`, then `first=7 last=0`. Missing aggregate members are initialized to the appropriate zero/null values. This semantic initialization is not the same claim as all-bits-zero being valid for every type.

An uninitialized automatic local does not receive this default. Objects with static storage duration are initialized before startup, including when no explicit initializer is present. `int *pointer = NULL;` initializes a pointer to a null pointer value regardless of its byte representation.

## Designated and nested initializers — C99 {#designated-and-nested-initializers-c99}

```c [designated.c]
#include <stdio.h>

struct point { int x, y; };
struct shape { const char *name; struct point origin; int weights[3]; };

int main(void)
{
    int slots[] = { [2] = 7, [5] = 9 };
    struct shape shape = {
        .name = "box", .origin = { .y = 4 }, .weights = { [1] = 10 }
    };
    printf("slots=%zu zero=%d last=%d\n", sizeof slots / sizeof slots[0],
           slots[0], slots[5]);
    printf("%s origin=(%d,%d) weight=%d\n", shape.name,
           shape.origin.x, shape.origin.y, shape.weights[1]);
    return 0;
}
```

The array's inferred length is 6. Designators can target nested subobjects, such as `.origin.y` or `.weights[1]`, where their containing initializer permits it. Unspecified elements are zero-initialized. Prefer explicit nested braces over clever brace elision when it helps readers see the shape.

Repeated initializers can override earlier ones, and evaluations of overridden expressions need not behave like sequential assignments. Do not embed required side effects in an initializer list or depend on its subexpressions evaluating left to right. A GNU `[first ... last]` range designator is an extension, not ISO C99.

## String initialization has a special exact-fit rule

```c [string-initializers.c]
#include <stdio.h>

int main(void)
{
    char string[] = "cat";
    char bytes[3] = { 'c', 'a', 't' };
    printf("string bytes=%zu raw bytes=%zu\n", sizeof string, sizeof bytes);
    printf("string=%s raw=", string);
    if (fwrite(bytes, 1, sizeof bytes, stdout) != sizeof bytes) return 1;
    return putchar('\n') == EOF;
}
```

Output: `string bytes=4 raw bytes=3`, then `string=cat raw=cat`. C99 also permits the exact-fit spelling `char bytes[3] = "cat";` without storing the terminating zero; modern GCC can warn about it, so the example spells deliberate raw bytes explicitly. That array is **not a C string**. Passing it to strlen or `%s` would read beyond the intended bound. Prefer an inferred bound or room for the terminator when you want a string.

## Compound literals create unnamed objects — C99 {#compound-literals-create-unnamed-objects-c99}

```c [compound-literal.c]
#include <stdio.h>

struct point { int x, y; };
static void show(const struct point *point)
{
    printf("(%d,%d)\n", point->x, point->y);
}

int main(void)
{
    show(&(struct point){ .x = 3, .y = 4 });
    struct point point = {0};
    point = (struct point){ .x = 10, .y = 20 };
    show(&point);
    return 0;
}
```

Output: `(3,4)` then `(10,20)`. A compound literal is an lvalue designating an actual unnamed object. It is different from casting an existing value or using bare braces on the right of assignment. Struct assignment is permitted, but ordinary arrays cannot be assigned as whole arrays.

At file scope a C99 compound literal has static storage duration. Inside a block it has automatic storage duration associated with that block, rather than just the full expression. Do not return a pointer to one created inside a returning function or retain it after the block ends. Reaching the same compound-literal expression again within its associated block can reuse the same unnamed object; do not treat each evaluation as an independently owned allocation.

## Restrictions worth remembering

| Context | C99 rule |
| --- | --- |
| Static-storage initializer | Must meet constant-expression/string-literal requirements; an arbitrary function call is not permitted. |
| Variable-length array | Cannot have an initializer in C99; fill its elements after declaration. |
| Flexible array member | Does not gain a standard payload initializer or storage from a struct initializer. |
| Empty `{}` initializer | Not standard C99; use a suitable initializer such as `{0}`. |
| Union initializer | Initializes one member; absent a designator, the first named member is the relevant default. |

[Typedefs](./typedef) · [Constant expressions](./constants) · [Arrays](./arrays) · [C99 §6.7.8 and §6.5.2.5](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1256.pdf)
