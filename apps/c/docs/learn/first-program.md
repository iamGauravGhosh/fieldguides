# Your first C99 program

A C source file is text. GCC translates it into a program that your computer can execute. Start with one small file named `hello.c`.

## A complete program

```c [hello.c]
#include <stdio.h>

int main(void)
{
    puts("Hello, world!");
    return 0;
}
```

```sh
gcc -std=c99 -Wall -Wextra -Wpedantic -g hello.c -o hello
./hello
```

Expected output:

```text
Hello, world!
```

The command assumes a terminal with GCC installed. On Windows, use a GCC toolchain such as MinGW-w64 through MSYS2; the executable may be named `hello.exe`. On macOS the system command named `gcc` may actually be Clang; check `gcc --version` and use the GNU GCC executable's name if needed.

## Read every part

- `#include <stdio.h>` makes standard input/output declarations available. It does not paste the implementation of `puts` into your program.
- `int main(void)` defines the entry point for this hosted program. `int` describes its return type; `void` means it accepts no arguments.
- Braces group the function body. A semicolon ends each expression statement.
- `puts` writes a zero-terminated string and a newline to standard output. Our first example assumes output succeeds; production code can check whether `puts` returns `EOF`.
- `return 0` reports success to the environment. C99 also gives this behavior when execution reaches the closing brace of `main`.

## Change a value

```c [greeting.c]
#include <stdio.h>

int main(void)
{
    const char *name = "Ada";
    int lessons = 3;
    printf("Hello, %s. You completed %d lessons.\n", name, lessons);
    return 0;
}
```

Output: `Hello, Ada. You completed 3 lessons.` A **variable** is a named object that stores a value. `const char *` lets us read the literal's characters without trying to modify them. `%s` and `%d` tell `printf` the types to expect.

## What the command means

| Option | Purpose |
| --- | --- |
| `-std=c99` | Select C99 instead of depending on the installed GCC default. |
| `-Wall -Wextra` | Enable useful groups of warnings. `-Wall` does not mean every warning. |
| `-Wpedantic` | Diagnose various departures from the selected ISO language. |
| `-g` | Include information for a debugger. |
| `-o hello` | Choose the executable's name. |

::: tip Read the first diagnostic first
A missing semicolon can cause many later messages. Fix the earliest meaningful diagnostic and try again. See [GCC tooling](../gcc/tooling).
:::

Next: [types and declarations](../language/types).
