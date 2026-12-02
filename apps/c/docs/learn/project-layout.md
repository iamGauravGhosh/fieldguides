# Organize a C project

Start with the [three-file temperature example](./multiple-files). The same code can grow into a small directory layout without changing its public function names.

## A useful starting layout

```text
temperature/
├── include/
│   └── temperature.h
├── src/
│   ├── main.c
│   └── temperature.c
├── build/                 generated objects and executable
├── Makefile
└── README.md
```

The ready-to-copy version is in this repository's **examples/temperature/** directory. build/ is generated; keep it out of source control. A larger project can add tests/, examples/, and docs/ as those responsibilities appear. No particular folder layout is required by ISO C; choose one that keeps ownership and dependencies understandable.

## Move files, then add the include path

Move the existing header into include/ and both source files into src/. Their include directives remain `#include "temperature.h"`. From the project root:

```sh
mkdir -p build
gcc -std=c99 -Wall -Wextra -Wpedantic -Iinclude \
    src/main.c src/temperature.c -o build/temperature-demo
./build/temperature-demo
```

The output is unchanged. -Iinclude is resolved relative to the compiler command's working directory. It tells GCC where declarations may be found; both .c implementations still need to be listed. [GCC directory search options](https://gcc.gnu.org/onlinedocs/gcc/Directory-Options.html) document -I, -iquote, and -isystem.

For separate compilation, use the same language, warning, include, and relevant feature settings for each source:

```sh
gcc -std=c99 -Wall -Wextra -Wpedantic -Iinclude -c src/main.c -o build/main.o
gcc -std=c99 -Wall -Wextra -Wpedantic -Iinclude -c src/temperature.c -o build/temperature.o
gcc build/main.o build/temperature.o -o build/temperature-demo
```

Avoid scattering `../../...` include paths through source files when one consistent include root can express the dependency. Do not add arbitrary system directories with -I to silence a missing dependency; install/configure the appropriate library and use its documented flags.

## Give each module one clear responsibility

Group related operations around a concept: temperature conversion, configuration parsing, an owned buffer, or a file-format reader. Keep main focused on application setup, input/output policy, and connecting those modules.

A source file can use several headers. A header does not need a matching .c file if it only defines shared types or intentional header helpers. Conversely, an application-only .c file may not need its own public header. Avoid creating one giant header that forces every file to depend on everything.

Use module-prefixed public names, such as temperature_to_celsius, because external C names share a broad program namespace. Make implementation-only helper functions static so another translation unit does not depend on them accidentally.

## Public and private headers

A public header is the interface intended for callers. A private header can share details between implementation files without exposing them as part of the supported interface.

```text
include/project/buffer.h       public operations and opaque type
src/buffer_internal.h         private layout/helpers, if needed
src/buffer.c                  allocation and ownership
src/buffer_io.c               related implementation using private details
```

Callers include project/buffer.h through a configured include root. Private files can include buffer_internal.h. Keep the private header self-contained too. If only one implementation file needs a detail, leaving it in that .c file is simpler than creating another header.

For a complete public opaque type, see [the counter module](../language/modules#a-complete-opaque-type-module).

## Make headers self-contained

A header should include the declarations its own interface needs. For example, a buffer view using size_t needs stddef.h directly, even if most current callers happen to include stdio.h first.

```c [buffer_view.h]
#ifndef FIELDGUIDE_BUFFER_VIEW_H
#define FIELDGUIDE_BUFFER_VIEW_H

#include <stddef.h>

struct buffer_view {
    const unsigned char *data;
    size_t length;
};

#endif
```

```c [header-check.c]
#include "buffer_view.h"
#include "buffer_view.h"
#include <stdio.h>

int main(void)
{
    const unsigned char data[] = { 10, 20, 30 };
    struct buffer_view view = { .data = data, .length = sizeof data };
    printf("length=%zu first=%u\n", view.length, (unsigned)view.data[0]);
    return 0;
}
```

Output: `length=3 first=10`. Including the header first checks that it does not depend on accidental prior includes; including it twice checks this ordinary guard pattern. A header need not include stdio.h merely because one implementation prints its result.

Include the module's own header first in its implementation. This makes missing interface dependencies and mismatched declarations easier to detect.

## Break circular dependencies by separating interfaces

Include guards prevent endless repeated inclusion, but cannot make an incomplete type usable by value. If two records only need pointers to each other, forward-declare their tags:

```c [relations.h]
#ifndef FIELDGUIDE_RELATIONS_H
#define FIELDGUIDE_RELATIONS_H

struct owner;
struct item;

struct item { struct owner *owner; };
struct owner { struct item *selected; };

#endif
```

```c [relations.c]
#include "relations.h"
#include <stdio.h>

int main(void)
{
    struct owner owner = {0};
    struct item item = { .owner = &owner };
    owner.selected = &item;
    printf("same owner=%d\n", owner.selected->owner == &owner);
    return 0;
}
```

Output: `same owner=1`. A pointer can refer to an incomplete type. A by-value member requires the full type; two structs cannot recursively contain each other by value with finite size. If headers still depend on one another heavily, move a genuinely shared type into a smaller interface or revise the module boundary.

## Shared objects need one definition

If an interface genuinely needs a shared variable, declare it with extern in a guarded header and define it in exactly one .c file. Putting `int settings;` in a header is a tentative definition, and `int settings = 0;` is a definition; neither is a safe substitute for that extern declaration.

Prefer functions or an explicit context object when callers do not need direct mutable access. A `static` variable in a header gives each translation unit its own object, which can silently split what you thought was shared state. C's file-scope const does not automatically give an object internal linkage. See [the definition table](../language/modules#declarations-definitions-and-tentative-definitions).

## Add tests and dependencies without mixing executables

When adding a tests/ directory, keep its test main out of the application's source list. A test executable can link the same implementation objects with its own entry point. Avoid an unrestricted `src/*.c tests/*.c` command when those folders contain several programs.

Third-party libraries normally provide headers plus compiled code or source. Configure their header paths and link inputs separately. A successful include does not prove the library was linked, and adding -I cannot fix an undefined-reference error. Use the dependency's supported build flags and compatible ABI/version settings.

Next: [write a small Makefile](../gcc/makefiles) to rebuild affected objects automatically when headers change.
