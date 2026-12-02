# Your first program with multiple files

**C99 + GCC.** Once a program has several responsibilities, split them into small modules. A module usually has a header describing its public interface and a source file implementing that interface. Start here before the more advanced [opaque-type module](../language/modules).

## What “using another C file” means

In a normal C99 project, you write `#include "temperature.h"` to make declarations available, compile the relevant .c files, then link their object code together. C99 has no general import statement that loads another source module for you.

| File | Its job |
| --- | --- |
| main.c | Uses the interface and runs the application. |
| temperature.h | Declares the operations other files may call. |
| temperature.c | Defines those operations. |
| An object file, such as temperature.o | Compiler output for one source file; linked into the executable. |

An include is preprocessing, not a library installation or a link step. Including a function's declaration does not automatically supply its implementation. See [GCC's header explanation](https://gcc.gnu.org/onlinedocs/cpp/Header-Files.html).

## Create the public header

Save this as temperature.h. The functions operate on ordinary, finite temperature values within the floating-point range. These mathematical conversions do not validate physical sensor limits.

```c [temperature.h]
#ifndef FIELDGUIDE_TEMPERATURE_H
#define FIELDGUIDE_TEMPERATURE_H

double temperature_to_fahrenheit(double celsius);
double temperature_to_celsius(double fahrenheit);

#endif
```

Each prototype gives the return type, name, and parameter types, followed by a semicolon. It has no function body. A header can also define shared struct/enum types, typedefs, and carefully chosen macros.

The `#ifndef`/`#define`/`#endif` wrapper is an **include guard**. The first include defines the guard name. A later include in the same translation unit skips the enclosed contents. Give every header its own project-prefixed guard; copying the same guard into another header can silently hide its declarations. [GCC documents this pattern](https://gcc.gnu.org/onlinedocs/cpp/Once-Only-Headers.html).

## Create the implementation

Save this as temperature.c in the same directory for now.

```c [temperature.c]
#include "temperature.h"

double temperature_to_fahrenheit(double celsius)
{
    return celsius * (9.0 / 5.0) + 32.0;
}

double temperature_to_celsius(double fahrenheit)
{
    return (fahrenheit - 32.0) * (5.0 / 9.0);
}
```

The definition supplies each function's body. Include the module's own header so GCC can check the declared interface against its definitions. The floating constants avoid accidental integer division such as `5 / 9`, which is zero.

## Use the header from another source file

Save this as main.c beside the other two files.

```c [main.c]
#include "temperature.h"
#include <stdio.h>

int main(void)
{
    printf("20.0 C = %.1f F\n", temperature_to_fahrenheit(20.0));
    printf("212.0 F = %.1f C\n", temperature_to_celsius(212.0));
    return 0;
}
```

The header tells the compiler how the calls are typed. main.c does not need to know how the formulas are implemented. Later you can change those internals while preserving the interface.

## Compile both source files and run

From the directory containing these files:

```sh
gcc -std=c99 -Wall -Wextra -Wpedantic main.c temperature.c -o temperature-demo
./temperature-demo
```

Expected output:

```text
20.0 C = 68.0 F
212.0 F = 100.0 C
```

Pass both .c files. Do not pass temperature.h as a normal compilation input: it is already included where needed. On GNU/Linux, GCC normally creates temporary object files internally and links the executable for this one-command form.

## Understand separate compilation

The same operation can be split into two compilations and a link:

```sh
gcc -std=c99 -Wall -Wextra -Wpedantic -c main.c -o main.o
gcc -std=c99 -Wall -Wextra -Wpedantic -c temperature.c -o temperature.o
gcc main.o temperature.o -o temperature-demo
```

The `-c` option stops before linking. Each .c file, after preprocessing its includes, forms its own translation unit. The final command resolves the calls between those units. An object file normally cannot be run as an executable. [GCC's compilation stages](https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html) describe this distinction.

If only temperature.c changes, rebuild temperature.o and relink. If temperature.h changes, recompile every source file that depends on it, then relink. Build tools can track those dependencies automatically.

## Why including a .c file usually causes trouble

This is the common mistake:

```c
#include "temperature.c" /* Avoid this in an ordinary modular project. */
```

The preprocessor can include arbitrary file contents, so the spelling is technically possible. But this copies the function bodies into the including translation unit. Compiling temperature.c separately as well then supplies duplicate definitions. Including it from several .c files can repeat that problem across the program.

Use its .h interface and compile its .c implementation once. Some projects intentionally use amalgamations or unity builds; those are deliberate build arrangements with different rules, rather than the beginner module pattern.

## Quotes and angle brackets with GCC

| Include | Typical use and search behavior |
| --- | --- |
| `#include "temperature.h"` | A project header. GCC first searches relative to the file containing the directive, then configured quote/include paths. |
| `#include <stdio.h>` | A system/library header. GCC searches configured include paths and system locations. |

Both forms request preprocessing. The important distinction is search behavior, not that one magically links a library. `-Iinclude` adds an include directory; it does not search that directory for .c files to compile. Avoid naming your own header stdio.h or math.h, because a configured include path can shadow a system header. [GCC include syntax](https://gcc.gnu.org/onlinedocs/cpp/Include-Syntax.html).

## What belongs in a header?

| Usually appropriate | Usually keep in a .c file |
| --- | --- |
| Public function prototypes | Ordinary external function bodies |
| Shared struct/enum definitions and typedefs | Private helpers and private struct layouts |
| Necessary constants/macros | Writable global object definitions |
| A deliberate extern declaration for a shared object | The single definition of that shared object |
| A deliberate static inline helper | Application entry points such as main |

Include guards prevent repeated processing **within one translation unit**. They do not turn a function body or global definition into one program-wide instance. Read [declarations and definitions](../language/modules#declarations-definitions-and-tentative-definitions) before sharing state.

## Recognize common diagnostics

| Diagnostic or symptom | Likely cause | Next check |
| --- | --- | --- |
| Header file not found | Wrong name, case, relative location, or include path | Check the tree and -I options. |
| Implicit function declaration | No visible prototype before the call | Include the correct header and check its guard. |
| Conflicting types | Declaration and definition disagree | Include the same public header in caller and implementation. |
| Undefined reference | A required implementation was not linked, has a different name, or is private static | Check source/object inputs and the function definition. |
| Multiple definition | A body/object was defined in multiple units, or the same implementation was linked twice | Move ordinary definitions out of shared headers and remove duplicate inputs. |
| Multiple main definitions | An application and a separate test/example were linked as one executable | Give each executable its own source list. |

Next: [organize the files into folders](./project-layout), then [automate the build with GNU Make](../gcc/makefiles).
