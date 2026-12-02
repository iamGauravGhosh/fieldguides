# The C language

Start with the C99 foundation, then follow the connections. This map covers syntax, semantics, and the rules that make otherwise ordinary-looking C expressions safe or unsafe.

**Find a name:** [keyword, operator and feature index](./symbols). **Check depth:** [C99 coverage and limits](./coverage). For type aliases, start with the dedicated [typedef guide](./typedef).

## Feature map

| Area | Features | Guide |
| --- | --- | --- |
| Source and translation | Tokens, comments, literals, escapes, headers, declarations, definitions, translation units | [Declarations and source](./declarations), [preprocessor](./preprocessor) |
| Types | Integer, floating, Boolean, void, pointers, arrays, functions, complete/incomplete types | [Types](./types), [declarations](./declarations) |
| Type aliases and qualifiers | typedef, const, volatile, restrict, pointer alias traps | [Typedef](./typedef), [qualifiers](./qualifiers) |
| Initial values and constants | Designated/nested/string initialization, compound literals, integer constant expressions, promotions | [Initialization](./initialization), [constants](./constants) |
| Values and expressions | Lvalues, conversions, promotions, arithmetic, comparison, logical/bit operations, sequencing | [Operators](./operators) |
| Statements | Blocks, if/else, switch, loops, labels, break, continue, goto, return | [Control flow](./control-flow) |
| Interfaces | Prototypes, parameters, return values, callbacks, recursion, inline, variadic functions | [Functions](./functions), [stdarg](../library/stdarg) |
| Collections | Array bounds, multidimensional arrays, VLA types, string termination | [Arrays](./arrays) |
| Indirection | Addresses, pointer arithmetic, null pointers, allocation, ownership | [Pointers](./pointers) |
| Data modeling | Structs, unions, enum constants, bit-fields, designated initializers, compound literals, flexible arrays | [Aggregates](./aggregates) |
| Representation details | Enumeration values/types, bit-field widths, signedness, layout limitations | [Enum and bit-field rules](./enums-bitfields) |
| Multi-file interfaces | Header creation, include paths, compilation/linking, public/private interfaces, opaque types, extern/static, tentative definitions, inline | [First multi-file program](../learn/multiple-files), [project layout](../learn/project-layout), [modules](./modules) |
| Identity and duration | Scope, namespaces, linkage, automatic/static/allocated duration, storage classes | [Storage](./storage), [declarations](./declarations) |
| Low-level rules | Object representation, effective type, alignment, aliasing, const/volatile/restrict | [Object model](./object-model) |
| Preprocessing | Includes, macro expansion, conditionals, stringizing, token pasting, variadic macros, pragmas | [Preprocessor](./preprocessor) |
| Numerical C | Real/complex arithmetic, floating environment, generic math | [Math](../library/math), [complex](../library/complex), [fenv](../library/fenv), [tgmath](../library/tgmath) |
| Later standards | C11 atomics, threads, generics and alignment; C23 language/library changes | [Advanced C](./advanced), [C23](./c23) |

## Every C99 keyword, grouped by its job

| Job | Keywords |
| --- | --- |
| Fundamental types | `void`, `char`, `short`, `int`, `long`, `float`, `double`, `signed`, `unsigned`, `_Bool`, `_Complex`, `_Imaginary` (conditional imaginary support) |
| Aggregate and named types | `struct`, `union`, `enum`, `typedef` |
| Storage and functions | `auto`, `register`, `static`, `extern`, `inline` |
| Qualifiers | `const`, `volatile`, `restrict` |
| Decisions | `if`, `else`, `switch`, `case`, `default` |
| Repetition | `for`, `while`, `do` |
| Control transfer | `break`, `continue`, `goto`, `return` |
| Size inquiry | `sizeof` |

Preprocessor directive words such as `include` and `define` are not C keywords. `bool` is a header macro in C99; it becomes a keyword in C23. [Version notes](../gcc/standards) explain which spellings belong to which edition.

## A practical reading order

If you are new, start with [types](./types), [control flow](./control-flow), and [functions](./functions). If you already write C, focus on [ownership](./pointers), [object access rules](./object-model), and [undefined behavior](../learn/undefined-behavior). These prevent many errors that a syntax reference alone will not explain.
