# The preprocessor

Before C translation, preprocessing includes files, expands macros, and selects conditional sections. Macros manipulate tokens; they are not typed functions.

## Headers and include guards

```c [geometry.h]
#ifndef FIELDGUIDE_GEOMETRY_H
#define FIELDGUIDE_GEOMETRY_H

struct point { double x, y; };
double distance(struct point a, struct point b);

#endif
```

Use `<stdio.h>` for implementation headers and `"geometry.h"` for your project header. Put declarations in the header and ordinary external definitions in one `.c` file. Include guards prevent repeated definitions within a translation unit. `#pragma once` is widely supported but not ISO C.

For a step-by-step explanation of creating .h/.c files and linking them together, read [your first multi-file program](../learn/multiple-files). For include directories and circular-header design, see [project organization](../learn/project-layout).

## Macro expressions can repeat work

```c
#define SQUARE(x) ((x) * (x))
```

Even with parentheses, `SQUARE(i++)` is unsafe: it expands to two unsequenced modifications. A typed `static inline` function evaluates its argument once and is usually clearer. If you need a multi-statement macro, use `do { ... } while (0)` so it acts as one statement.

## Conditional compilation and C99 features

```c [version-check.c]
#include <stdio.h>

#define STRINGIFY_INNER(x) #x
#define STRINGIFY(x) STRINGIFY_INNER(x)
#define JOIN_INNER(a, b) a##b
#define JOIN(a, b) JOIN_INNER(a, b)

#if !defined(__STDC_VERSION__) || __STDC_VERSION__ < 199901L
#error This program needs C99 or newer
#endif

int main(void)
{
    int JOIN(item, 1) = 7;
    printf("C version: " STRINGIFY(__STDC_VERSION__) ", item=%d\n", item1);
    return 0;
}
```

`#` stringizes an argument and `##` pastes tokens; the two-level pattern expands an argument before stringizing or pasting it. `defined` belongs in `#if` or `#elif`. Undefined identifiers in `#if` act like zero, so `-Wundef` can catch spelling mistakes.

C99 adds variadic macros: `#define LOG(...) fprintf(stderr, __VA_ARGS__)`. An empty optional tail is awkward in portable C99; GCC's comma-swallowing extension and C23 `__VA_OPT__` are separate features. Do not silently mix them into C99 examples.

## Useful predefined macros

`__FILE__` and `__LINE__` identify the source position. `__DATE__` and `__TIME__` identify translation time, not execution time, and can harm reproducible builds. `__STDC__` and `__STDC_VERSION__` describe conformance/version. `__func__` is a predefined identifier inside functions since C99, not a preprocessor macro.

`#line` changes reported line/file information. `#error` requires a diagnostic. C99 `_Pragma("...")` makes pragma use possible from macro expansions; pragma meanings are implementation-defined. C23 adds `#warning`, `#embed`, `#elifdef`, `#elifndef`, and `__has_include` facilities. See [C23](./c23).

## Names to leave alone

Do not invent names beginning with two underscores or an underscore followed by an uppercase letter. File-scope underscore names and standard library identifiers have additional reservations. A project-specific prefix keeps public APIs from colliding with the implementation or another library.

## All C99 directive families

| Directive | Purpose |
| --- | --- |
| `#include` | Process a header's contents at this position. Macro-expanded header names have specified restrictions. |
| `#define`, `#undef` | Introduce or remove an object-like/function-like macro definition. |
| `#if`, `#ifdef`, `#ifndef` | Begin a conditional group using preprocessing integer rules or macro existence. |
| `#elif`, `#else`, `#endif` | Select another branch or finish the conditional group. |
| `#line` | Set the logical source line/file used in diagnostics and predefined source-location macros. |
| `#error` | Require a diagnostic with the specified message tokens. |
| `#pragma` | Request implementation-defined behavior, or one of the standard STDC pragma forms. |
| A line containing only `#` | Null directive; has no effect. |

Macro arguments adjacent to # or ## have special expansion rules. A function-like macro's opening parenthesis must immediately follow its name in the definition; whitespace there changes it into an object-like macro. Macros can expand other macros, but self-references are suppressed under the rescanning rules rather than expanding forever.

## A complete variadic macro example — C99 {#a-complete-variadic-macro-example-c99}

```c [variadic-macro.c]
#include <stdio.h>

#define REPORT(...) fprintf(stdout, __VA_ARGS__)

int main(void)
{
    if (REPORT("value=%d\n", 42) < 0) return 1;
    if (REPORT("done\n") < 0) return 1;
    return 0;
}
```

Output: `value=42` then `done`. Here the entire argument list is variadic, so the format-only call still provides a nonempty argument list. In a C99 macro with a separate named format parameter, omitting its required variadic argument is a different issue. C23's __VA_OPT__ and GNU comma-removal patterns must be labeled by their own version/extension.

## _Pragma and standard floating pragmas {#pragma-and-standard-floating-pragmas}

C99 `_Pragma("...")` produces pragma processing from a string literal and can be generated by a macro. Unlike an ordinary macro expansion, it is a route to a pragma operation rather than an attempt to manufacture a new # directive.

```c
#define PRAGMA_INNER(text) _Pragma(#text)
#define PRAGMA(text) PRAGMA_INNER(text)
/* Illustrative request; check whether your compiler implements it. */
PRAGMA(STDC FP_CONTRACT OFF)
```

| Standard pragma | Meaning |
| --- | --- |
| `STDC FENV_ACCESS` | Indicate whether the program accesses floating exception flags or nondefault control modes. |
| `STDC FP_CONTRACT` | Permit/disallow the specified contraction of floating expressions, subject to the implementation and standard rules. |
| `STDC CX_LIMITED_RANGE` | Permit specified limited-range complex arithmetic shortcuts when the programmer accepts responsibility for the applicable range issues. |

These take ON, OFF, or DEFAULT under their specified placement/scope rules. [GCC's C status table](https://gcc.gnu.org/projects/c-status.html) lists the standard pragmas as unimplemented and describes limitations in related command-line substitutes. A standard spelling does not prove that GCC implements the requested numerical environment semantics. See [fenv](../library/fenv) and [GCC optimization options](https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html).

## Translation phases: why source order can surprise you

The standard describes conceptual phases; an implementation need not run eight separate programs.

| Phase | Main work |
| --- | --- |
| 1 | Map source characters and process C99 trigraphs. |
| 2 | Splice backslash-newline pairs. This happens before comments are recognized. |
| 3 | Form preprocessing tokens and whitespace; replace comments with spaces. |
| 4 | Execute directives, expand macros, and process _Pragma; included files undergo their applicable phases. |
| 5 | Convert characters/escapes in character constants and string literals to the execution character set as specified. |
| 6 | Concatenate adjacent string literals. |
| 7 | Convert preprocessing tokens into language tokens and perform syntax/semantic translation. |
| 8 | Resolve external references and combine required translation units/library components. |

This explains why a backslash at the end of a // comment can cause the following physical line to remain part of the comment, and why replacing a comment does not paste two neighboring identifiers into one token. Use gcc -E to inspect preprocessed output when diagnosing macro problems.

## Additional predefined environment macros

`__STDC_HOSTED__` distinguishes hosted and freestanding environments. Conditional C99 macros such as `__STDC_IEC_559__`, `__STDC_IEC_559_COMPLEX__`, and `__STDC_ISO_10646__` advertise specified implementation properties when defined; absence/presence and meanings must be interpreted according to the selected standard. They are not a substitute for checking the actual numerical or text contract your application needs.

[Search language constructs](./symbols) · [C99 coverage map](./coverage)
