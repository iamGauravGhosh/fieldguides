# Temperature: a small C99 project

This is the complete example for the [multiple-file lesson](../../docs/learn/multiple-files.md), [project organization guide](../../docs/learn/project-layout.md), and [GNU Make guide](../../docs/gcc/makefiles.md).

- `include/temperature.h` is the guarded public interface.
- `src/temperature.c` implements the conversions.
- `src/main.c` uses that interface.
- `Makefile` tracks source/header dependencies and links one executable.
- `expected-output.txt` is the example's expected output for CI verification.

With GNU Make and GCC, from this directory:

```sh
make
./build/temperature-demo
```

Expected output:

```text
20.0 C = 68.0 F
212.0 F = 100.0 C
```

The mathematical functions assume ordinary finite input values within floating-point range. The example demonstrates file organization, not physical sensor validation.

Builds are run in CI in this workspace. `pnpm check` from the repository root checks the documentation examples without creating object files or executables, and verifies that these source files and the Makefile match the lesson text. The CI workflow additionally compiles, links, and executes this complete project. It also checks that changing the public header triggers recompilation of both dependent source files.
