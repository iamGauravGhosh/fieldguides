# typedef — give a type a useful name

**Since C90; all examples on this page work in C99.** `typedef` declares another name for a type. It does not allocate an object, introduce a distinct type, or perform a textual substitution like a macro.

```c
typedef unsigned long item_count;
/*        existing type  new name */
```

After that declaration, `item_count count = 12;` declares an object with the same type as `unsigned long`. The compiler does not prevent you from mixing two aliases of the same type just because their names describe different units.

## Give a simple type a domain name

```c [typedef-values.c]
#include <stdio.h>

typedef unsigned long item_count;
typedef double metres;
typedef double seconds;

int main(void)
{
    item_count count = 12;
    metres distance = 100.0;
    seconds duration = 20.0;
    printf("items=%lu speed=%.1f m/s\n", count, distance / duration);
    return 0;
}
```

Output: `items=12 speed=5.0 m/s`. `metres` and `seconds` document intent but are both `double`; even assigning a duration to a distance is allowed. If incompatible units must be rejected by the type system, use distinct wrapper structs and appropriate functions.

## Name a struct and refer to itself

```c [typedef-struct.c]
#include <stdio.h>

typedef struct node node;
struct node {
    int value;
    node *next;
};

int main(void)
{
    node second = { .value = 20, .next = NULL };
    node first = { .value = 10, .next = &second };
    for (const node *p = &first; p != NULL; p = p->next) {
        printf("%d\n", p->value);
    }
    return 0;
}
```

Output: `10` then `20`. `node` is a typedef name; `struct node` uses a tag in a different namespace. The forward declaration establishes an incomplete type: pointers to it are permitted before its fields are defined.

You can also combine the definition and alias:

```c
typedef struct point { double x, y; } point;
typedef struct { double real, imaginary; } pair;
```

Keeping a tag helps forward declarations and recursive types. An anonymous struct alias is useful for simple nonrecursive values, but a later declaration of `struct pair` would introduce a different type.

## Simplify a callback declaration

```c [typedef-callback.c]
#include <stdio.h>

typedef int (*transform_fn)(int);
static int twice(int value) { return value * 2; }
static int apply(int value, transform_fn transform) { return transform(value); }

int main(void)
{
    transform_fn operation = twice;
    printf("%d\n", apply(21, operation));
    return 0;
}
```

Output: `42`. The callback must be non-null and have the compatible function type; the example passes `twice`. An alternative is `typedef int transform_fn(int);` followed by `transform_fn *operation;`. State whether your alias names a function type or a pointer type so readers can follow it.

## Name an array type

```c [typedef-array.c]
#include <stdio.h>

typedef int row[3];

int main(void)
{
    row values = { 10, 20, 30 };
    row *whole_row = &values;
    printf("elements=%zu middle=%d\n", sizeof values / sizeof values[0],
           (*whole_row)[1]);
    return 0;
}
```

Output: `elements=3 middle=20`. `row *` points to an array of three ints, rather than to one int or to a pointer. An array-typed function parameter still adjusts to a pointer even when the array type is hidden behind a typedef.

## The pointer alias and const trap

```c [typedef-const.c]
#include <stdio.h>

typedef int *int_pointer;

int main(void)
{
    int value = 10;
    const int_pointer fixed = &value;
    *fixed = 42;
    printf("%d\n", value);
    return 0;
}
```

Output: `42`. Here `const int_pointer` means **`int *const`**: a fixed pointer to a writable int. It does not mean `const int *`. `const` qualifies the aliased pointer type as a whole. This is a good reason to keep pointer stars visible in ordinary object declarations.

Likewise, `typedef int *int_pointer; int_pointer a, b;` declares two pointers, while `#define INT_POINTER int *` followed by `INT_POINTER a, b;` declares only the first as a pointer. A macro is token replacement, not a type alias.

## Variable-length array aliases — C99 {#variable-length-array-aliases-c99}

```c [typedef-vla.c]
#include <stddef.h>
#include <stdio.h>

static void show_row(size_t count)
{
    typedef int runtime_row[count];
    runtime_row values;
    for (size_t i = 0; i < count; ++i) values[i] = 0;
    printf("elements=%zu\n", sizeof values / sizeof values[0]);
}

int main(void)
{
    show_row(3);
    return 0;
}
```

Output: `elements=3`. The evaluated bound must be positive. The bound is captured when execution reaches the typedef declaration; later changes to a bound variable do not resize that type. VLA typedefs are variably modified types and have block/prototype-scope restrictions. Do not put an untrusted large automatic allocation on the stack; use checked allocated storage instead.

## Opaque types and public interfaces

`typedef struct counter counter;` in a public header lets callers hold `counter *` without knowing the layout. Define the fields in the implementation and expose create/destroy/operation functions. This hides representation, but ownership still needs documentation. See the complete [multi-file example](./modules).

## Good uses and common mistakes

| Situation | Guidance |
| --- | --- |
| A meaningful domain name or long callback type | An alias can make the interface easier to read. |
| Need a distinct, incompatible type | Use a distinct struct; a typedef alone cannot enforce that. |
| Ordinary pointer variables | Prefer visible pointer syntax unless abstraction benefits outweigh hidden indirection. |
| Need to know size or range | Follow the underlying type; the alias adds no guarantees. |
| Alias in a header | Protect the header with include guards; do not depend on repeated same-scope typedef declarations being accepted in C99. |
| Alias in a smaller block | It has block scope and can hide an outer ordinary identifier; avoid confusing shadowing. |

In the C99 grammar `typedef` is classified as a storage-class specifier, although it creates a type name rather than object storage. That classification does not make it interchangeable with `static` or `extern` in one declaration.

[Read declarators](./declarations) · [Qualifiers](./qualifiers) · [Language index](./symbols) · [C99 type-definition rules, §6.7.7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1256.pdf)
