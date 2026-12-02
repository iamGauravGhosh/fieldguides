# Warnings, debugging, and sanitizers

Use diagnostics while writing the program, then inspect actual behavior with a debugger and runtime instrumentation.

## Compiler warnings

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic -Wconversion -Wshadow -g main.cpp -o app
```

Wall does not mean every warning. Wextra enables more; Wpedantic diagnoses many departures from the selected ISO dialect. Wconversion and Wshadow can be useful but need context. Werror turns warnings into errors; it is appropriate for controlled examples, but compiler upgrades can introduce new warnings in other code.

## Syntax-only checks

```sh
g++ -std=c++20 -Wall -Wextra -Wpedantic -Werror -pthread -fsyntax-only main.cpp
```

This checks parsing, types, and many template instantiations without emitting objects or an executable. It does not check cross-file linkage or prove runtime results. This workspace uses this form locally; full compilation and execution run in CI.

## Debug a learning program

```sh
g++ -std=c++20 -g -Og main.cpp -o app
gdb ./app
```

Useful GDB commands are `break main`, `run`, `next`, `step`, `print variable`, `backtrace`, and `continue`. Debug symbols let the debugger relate instructions to source lines. Optimized code can make stepping and variable inspection less direct.

## Runtime instrumentation

```sh
g++ -std=c++20 -g -O1 -fsanitize=address,undefined -fno-omit-frame-pointer main.cpp -o app
./app
```

AddressSanitizer helps detect invalid memory accesses; UndefinedBehaviorSanitizer detects selected undefined operations. ThreadSanitizer uses a separate `-fsanitize=thread` build and should not be combined with AddressSanitizer. Instrumentation finds problems only in exercised paths and is not a correctness proof.

GNU container assertions with `-D_GLIBCXX_ASSERTIONS` can catch some contract mistakes. The stronger `-D_GLIBCXX_DEBUG` changes container representations and must be used consistently across translation units sharing those objects. Keep debug and release artifacts separate.

These commands are instructions for learners; repository-local validation remains syntax-only. See the [GCC instrumentation manual](https://gcc.gnu.org/onlinedocs/gcc/Instrumentation-Options.html) and [undefined behavior](/learn/undefined-behavior).
