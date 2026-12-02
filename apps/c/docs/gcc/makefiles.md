# Build a multi-file project with GNU Make

After learning [separate compilation](../learn/multiple-files#understand-separate-compilation), automate those commands. GNU Make is a build tool outside ISO C; the C sources in this example remain C99. This guide uses a shell environment such as GNU/Linux.

## Start from the organized example

Use the layout from [project organization](../learn/project-layout), or the supplied examples/temperature/ directory. Put this Makefile beside include/ and src/:

```makefile [Makefile]
CC = gcc
CPPFLAGS += -Iinclude
CFLAGS += -std=c99 -Wall -Wextra -Wpedantic
OBJECTS = build/main.o build/temperature.o
PROGRAM = build/temperature-demo

.PHONY: all clean
all: $(PROGRAM)

$(PROGRAM): $(OBJECTS)
	$(CC) $(LDFLAGS) $(OBJECTS) $(LDLIBS) -o $@

build/%.o: src/%.c | build
	$(CC) $(CPPFLAGS) $(CFLAGS) -MMD -MP -c $< -o $@

build:
	mkdir -p $@

-include $(OBJECTS:.o=.d)

clean:
	$(RM) $(OBJECTS) $(OBJECTS:.o=.d) $(PROGRAM)
```

Recipe lines begin with a **tab**, not ordinary indentation spaces. Save it with the name Makefile. Then:

```sh
make
./build/temperature-demo
```

The executable prints the same two conversion lines as the three-file lesson. Running make again with unchanged inputs normally does no compilation. make clean removes the listed generated object/dependency/executable files; it does not remove your source files.

## Read the rules

| Part | Meaning |
| --- | --- |
| `target: prerequisites` | Rebuild the target when missing or older than a relevant prerequisite. |
| all | The first normal target, so it is the default goal. |
| PROGRAM depends on OBJECTS | Link the application after its object files are up to date. |
| `build/%.o: src/%.c` | Pattern rule: compile a matching source into an object. |
| The order-only `\| build` prerequisite | Ensure the output directory exists without rebuilding objects merely because that directory's timestamp changes. |
| `$@` | The current target path. |
| `$<` | The first prerequisite, here the source path. |
| .PHONY | Mark command-oriented goals rather than treating matching filenames as completed work. |

Use an explicit source/object list while learning. It prevents accidentally linking another main from a test or standalone example. This simple project has one executable and one shared include directory; larger projects need equally explicit target ownership.

## Header dependencies are part of a correct build

Rebuilding only when a .c file changes is insufficient. A changed header can alter declarations, layouts, or inline definitions used by several sources.

GCC's -MMD writes user-header dependencies alongside compilation; -MP adds dummy header targets useful when a header is removed or renamed. The generated .d files tell Make which objects must be rebuilt. `-include` tolerates their absence on the first build. [GCC dependency options](https://gcc.gnu.org/onlinedocs/gcc/Preprocessor-Options.html).

Dependency files do not generally record that you changed command-line options. When changing language mode, ABI settings, important feature macros, or the compiler, do a clean rebuild or use separate output directories for different configurations.

## Keep compile and link flags in the right places

| Variable | Typical contents |
| --- | --- |
| CC | The C compiler command. |
| CPPFLAGS | Include directories and preprocessor definitions, such as -Iinclude or -DAPP_DEBUG=1. |
| CFLAGS | C language mode, diagnostics, debug information, and optimization settings. |
| LDFLAGS | Linker options and library search directories. |
| LDLIBS | Libraries, such as -lm, in a position after the object files that use them. |

The sample uses `+=` so existing environment flag values can be supplemented. GNU Make command-line assignments can override these settings. Keep -std=c99 selected when experimenting with flags for this reference. A library filename/search path is distinct from a header search path.

```sh
make clean
make CFLAGS='-std=c99 -Wall -Wextra -Wpedantic -g -Og'
```

If a toolchain option must appear in both compilation and linking, supply it in both steps. Configuration consistency matters just as much as deciding which file needs recompilation.

## Common mistakes

| Symptom | What to inspect |
| --- | --- |
| missing separator | A recipe was indented with spaces instead of a tab. |
| Stale behavior after editing a header | Header dependencies were not generated/included, or old objects belong to another configuration. |
| Undefined reference | The implementation object/library is missing from the link command. |
| Multiple definition of main | Several executable entry points were included in one object list. |
| Header not found | Check -I directories and the working directory used by the recipe. |

CMake and other build systems can generate builds for larger or cross-platform projects. Learn the compilation/linking model first so their configuration and errors remain understandable.

[GNU Make manual](https://www.gnu.org/software/make/manual/) · [Project organization](../learn/project-layout) · [GCC tooling](./tooling)
