# Declarations, initialization & source

A declaration describes a name. A definition supplies an object or function body. A declarator combines a base type with pointers, arrays, or function parameters. Read one layer at a time rather than trying to memorize complicated shapes.

## Read declarators from the name outward

| Declaration | Meaning |
| --- | --- |
| `int value;` | One int object. |
| `int *pointer;` | Pointer to int. |
| `int values[4];` | Array of four ints. |
| `int *values[4];` | Array of four pointers to int. |
| `int (*row)[4];` | Pointer to an array of four ints. |
| `int function(double);` | Function taking double and returning int. |
| `int (*callback)(double);` | Pointer to a function taking double and returning int. |
| `const int *read_only;` | Pointer through which the int cannot be modified. |
| `int *const fixed = &value;` | A non-reassignable pointer to a modifiable int. |

Array/function suffixes bind more tightly than pointer `*` unless parentheses change grouping. Use [typedefs](./typedef) for callbacks when that makes an interface clearer. An **abstract declarator** leaves out the name, as in the type name `int (*)[4]` used in a cast or sizeof.

## Complete and incomplete types

`struct item;` declares an incomplete struct type. You can declare a pointer to it before its fields are known. You cannot define an object of that incomplete type or ask for its size. Completing the definition later is useful for opaque module interfaces.

An array declared `extern int table[];` can be incomplete until a definition supplies its bound. `void` is an incomplete type that cannot be completed. Function types are not object types; you cannot apply sizeof to a function in ISO C.

## Compatible and composite types

Declarations referring to one object or function must have compatible types. Compatibility is a language rule rather than a test that the type names have identical spelling. A typedef and its underlying type designate the same type, and int and signed int are the same type. An int function parameter and a double parameter are not interchangeable.

```c
/* Compatible declarations of one external function. */
int process(int value);
int process(signed int value);

/* Compatible array declarations; the known bound supplies more information. */
extern int shared_values[];
extern int shared_values[4];
```

When compatible declarations are combined under the specified visibility/linkage rules, their composite type incorporates the permitted additional information, such as a known array bound or prototype information. This is not permission to merge arbitrary different declarations or let the linker guess a conversion.

Top-level qualification of a parameter is ignored when determining its function type: an int parameter and a const int parameter can declare the same function type, though the latter prevents modifying that local parameter in its definition. This does not erase qualification of a pointed-to object; const int * and int * parameters have different pointed-to types.

Distinct struct definitions are not made compatible simply by matching size or shape. C99 has special cross-translation-unit compatibility rules involving tags and members; include a shared header to avoid independently maintained versions of those declarations. This is an introductory account; consult C99 §6.2.7 and §6.7.5 for the detailed recursive compatibility rules.

## Initialization is recursive

```c [initialization.c]
#include <stdio.h>

struct options { int retries; double delay; const char *name; };

int main(void)
{
    int values[5] = { [2] = 7, [4] = 9 };
    struct options options = { .retries = 3, .name = "job" };
    printf("%d %d %d %.1f %s\n", values[0], values[2], values[4],
           options.delay, options.name);
    return 0;
}
```

Output: `0 7 9 0.0 job`. Unspecified aggregate members/elements are initialized as if they had static storage duration, giving the appropriate zero/null value. This is stronger than assuming that all-bits-zero represents every type's zero value. An initializer is different from a later assignment: ordinary arrays cannot be assigned as whole arrays.

Static-storage initializers have constant-expression restrictions. C99 const-qualified locals are not automatically integer constant expressions. C99 `{}` is not a standard empty initializer; `{0}` is the familiar portable idiom for ordinary aggregates.

See [initialization and compound literals](./initialization) for designated/nested/string initialization, and [constant expressions](./constants) for static-storage and integer-constant restrictions.

## Namespaces and scope

C has separate namespaces for labels, tags (`struct`, `union`, `enum` names), each struct/union's members, and ordinary identifiers. A typedef name shares the ordinary namespace with variables and functions. `struct point` and a variable named `point` can coexist, though clarity still matters.

Block scope ends at the matching brace. A declaration can hide an outer name. Function parameters have scope within their definition; prototype parameter names have prototype scope. Labels have function scope. These source-name rules are separate from [object lifetime and linkage](./storage).

## Text, escapes, and translation

- C99 accepts `//` and `/* ... */` comments. Block comments do not nest.
- Character/string escapes include `\n`, `\t`, `\r`, `\\`, `\'`, `\"`, octal escapes, and hexadecimal `\x...`. A hexadecimal escape consumes all following hex digits, so split adjacent literals when needed.
- Adjacent string literals are concatenated: `"hello, " "world"`. A backslash immediately followed by a physical newline splices source lines before comment processing.
- C99 universal character names such as `\u00E9` can represent permitted characters, with encoding and identifier restrictions. Ordinary source and execution encodings are implementation-defined; GCC has input/execution charset options.
- Digraphs such as `<%` and `%>` spell braces. C99 also recognizes historical trigraph sequences before line splicing; C23 removes trigraphs. Prefer ordinary punctuation.

Preprocessing does not perform arbitrary C evaluation. For example, #if cannot directly evaluate sizeof or read an enum declaration. See [preprocessor](./preprocessor).
