# Headers, modules & inline functions

C99 has translation units rather than a built-in module system. Put shared declarations in a header, include that header wherever they are used, and provide each ordinary external definition in one source file.

**New to multiple files?** First follow [your first multi-file program](../learn/multiple-files), which builds a simple header and implementation from scratch. Then read [project organization](../learn/project-layout) for directories, include paths, private headers, and circular dependencies. This page continues into opaque interfaces and inline-definition rules.

## A complete opaque-type module

Save these three files in the same directory. The public header gives the type a name without exposing its fields, so callers use pointers and the documented functions.

```c [counter.h]
#ifndef FIELDGUIDE_COUNTER_H
#define FIELDGUIDE_COUNTER_H

typedef struct counter counter;

/* Returns an owned counter, or NULL on allocation failure. */
counter *counter_create(unsigned initial);
/* Accepts NULL; otherwise releases the owned counter exactly once. */
void counter_destroy(counter *value);
/* Requires a live non-NULL counter. Unsigned wraparound is permitted. */
unsigned counter_increment(counter *value);

#endif
```

```c [counter.c]
#include "counter.h"
#include <stdlib.h>

struct counter { unsigned value; };

counter *counter_create(unsigned initial)
{
    counter *value = malloc(sizeof *value);
    if (value != NULL) value->value = initial;
    return value;
}

void counter_destroy(counter *value)
{
    free(value);
}

unsigned counter_increment(counter *value)
{
    return ++value->value;
}
```

```c [counter-main.c]
#include "counter.h"
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    counter *value = counter_create(0);
    if (value == NULL) return EXIT_FAILURE;
    unsigned first = counter_increment(value);
    unsigned second = counter_increment(value);
    printf("%u %u\n", first, second);
    counter_destroy(value);
    return EXIT_SUCCESS;
}
```

Compile and link both source files:

```sh
gcc -std=c99 -Wall -Wextra -Wpedantic counter.c counter-main.c -o counter-demo
./counter-demo
```

Output: `1 2`. Including the public header in counter.c lets the compiler check its definitions against the interface. main cannot inspect value's fields or ask sizeof(counter), because the type is incomplete there. The alias hides representation, not the need to respect ownership and threading rules.

## Declarations, definitions and tentative definitions

| At file scope | Meaning in an ordinary C99 project |
| --- | --- |
| `extern int mode;` | A declaration; arrange one external definition elsewhere. |
| `int mode = 0;` | An external definition. Putting this in a shared header can cause multiple definitions. |
| `int mode;` | A tentative definition, not a generally safe shared-header declaration. |
| `static int mode;` | A private object with internal linkage in this translation unit. In a header, each including unit gets its own object. |
| `const int mode = 1;` | A definition that normally has external linkage in C; const alone does not make a file-scope object private. |

Compatible declarations are essential even across files the compiler checks separately. A linker may not diagnose an incompatible declaration accurately. Do not fix a multiple-definition problem by blindly changing compiler common-symbol options; give the object one owner.

## static inline is the simple header-helper pattern — C99 {#static-inline-is-the-simple-header-helper-pattern-c99}

```c [inline-helper.c]
#include <stdio.h>

static inline double square(double value)
{
    return value * value;
}

int main(void)
{
    printf("%.0f\n", square(6.0));
    return 0;
}
```

Output: `36`. This definition may live in a guarded header; each translation unit has its own internal-linkage function. The compiler decides whether to substitute the body at a call site. The keyword does not guarantee optimization or eliminate a function pointer's valid behavior.

## External inline definitions need a deliberate design

Under C99 semantics, an external-linkage definition whose file-scope declarations all use inline without extern is an **inline definition**, and does not itself provide the required external definition for the program. A suitable extern declaration or definition changes the definition rules. GNU89 inline semantics differ, so copying an extern-inline pattern from GNU89 can reverse the intended outcome.

An external-linkage C99 inline definition also has restrictions involving references to internal-linkage identifiers and definitions of modifiable static-duration objects. Prefer static inline for small header helpers until you specifically need and understand the external-inline arrangement. See [GCC's inline rules](https://gcc.gnu.org/onlinedocs/gcc/Inline.html) and C99 §6.7.4.

## Best practices

Give each header an include guard and include the headers its own declarations need. Include it first in its implementation to expose missing dependencies. Keep private helpers static. Put ordinary function bodies in .c files, and reserve header definitions for deliberate patterns such as static inline. Document ownership, invalid inputs, and whether state is shared.

[Typedefs](./typedef) · [Scope, lifetime and linkage](./storage) · [GCC compilation stages](../gcc/tooling#compile-assemble-link)
