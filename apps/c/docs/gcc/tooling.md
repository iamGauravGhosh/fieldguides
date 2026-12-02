# Warnings & debugging with GCC

Let the compiler help you while a mistake is still small. Start with understandable warnings, then add targeted diagnostics for the kinds of code you write.

## A useful C99 command

```sh
gcc -std=c99 -Wall -Wextra -Wpedantic -Wconversion -Wshadow \
    -Wstrict-prototypes -Wmissing-prototypes -Wformat=2 \
    -g -Og program.c -o program
```

`-Wconversion` can be noisy; investigate the range/type relationship before adding a cast. `-Wformat=2` helps spot risky formatting patterns. `-Wstrict-prototypes` catches C99 declarations that omit parameter information. `-Wmissing-prototypes` encourages a declaration for externally visible functions; keep private helpers static.

`-Wall` does not enable every warning. `-Werror` turns warnings into errors and can be appropriate in controlled CI; compiler upgrades may introduce new diagnostics. See the [GCC warning manual](https://gcc.gnu.org/onlinedocs/gcc/Warning-Options.html).

## Compile, assemble, link

```sh
gcc -std=c99 -E program.c -o program.i  # inspect preprocessor output
gcc -std=c99 -S program.c -o program.s  # inspect assembly
gcc -std=c99 -c program.c -o program.o # compile an object file
gcc program.o -o program               # link
```

A missing declaration is a compile-time problem. An “undefined reference” usually means a missing definition or link input. For mathematical functions on many GNU/Linux systems, place `-lm` after the source/object files. For thread code use the toolchain's `-pthread` option at compilation and linking.

For a full project rather than a single source file, follow [the multi-file lesson](../learn/multiple-files), [directory organization](../learn/project-layout), and [GNU Make guide](./makefiles).

## Find runtime mistakes

```sh
gcc -std=c99 -Wall -Wextra -Wpedantic -g -Og \
    -fsanitize=address,undefined -fno-omit-frame-pointer \
    program.c -o program
./program
```

AddressSanitizer detects many out-of-bounds and lifetime errors. UndefinedBehaviorSanitizer catches selected invalid operations. They require platform runtime support and exercise only paths you execute. A clean run is useful evidence, not proof of correctness.

Use `-fsanitize=thread` in a **separate** concurrency build when supported; it cannot be combined with AddressSanitizer. GCC `-fanalyzer` performs additional static analysis and can find selected leak and path-dependent mistakes. [Instrumentation documentation](https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html) describes the actual support and limitations.

## Step through the program

```sh
gdb ./program
```

| GDB command | Effect |
| --- | --- |
| `break main` | Stop at the entry function. |
| `run` | Start execution. |
| `next` | Execute a source line without stepping into calls. |
| `step` | Step into the next call. |
| `print name` | Inspect an expression or object. |
| `backtrace` | Show active function calls. |
| `continue` | Resume until another stop. |
| `quit` | Leave the debugger. |

Try `-Og -g` for debugging and compare a failing optimized run if the bug is optimization-dependent. Undefined behavior often becomes more visible under optimization; do not “fix” it only by turning optimization off.

## Keep translation units consistent

Compile all source files with compatible headers, ABI settings, and feature-test macros. Do not mix a declaration of a function with an incompatible definition in another file. Include each module's own public header in its implementation.
