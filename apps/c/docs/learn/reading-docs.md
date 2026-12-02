# Read a function reference

A function's name is only part of its contract. You also need to know which values it accepts, what storage it touches, what it returns, and how you discover an error.

## Read a declaration

```c
char *fgets(char *restrict s, int n, FILE *restrict stream);
```

This is a declaration, not a complete program. Read it from the function name outward:

| Part | Meaning |
| --- | --- |
| `fgets` | The function's name. Declared by `<stdio.h>`. |
| `char *` before the name | Returns a pointer to characters, or a null pointer on failure/end-of-input. |
| `s` | A buffer you already own. The function does not allocate it. |
| `n` | Its usable size, as an `int`. At most `n - 1` characters are read. Use a size greater than one. |
| `stream` | An open stream such as `stdin`. |
| `restrict` | An aliasing promise relevant to accesses through these pointers. It is not a runtime bounds check. |

On success, `fgets` terminates the result with `\0` and keeps a newline if one was read. A line longer than the buffer is split across calls. A null return requires checking `feof` and `ferror` if you need to distinguish end-of-file from an input error.

## The questions to ask every time

1. Must I include a header or select a newer C version?
2. Does this function allocate storage, borrow my storage, or return a pointer into existing storage?
3. What are the bounds, lifetime, overlap, and null-pointer requirements?
4. Does the return value distinguish success, absence, and failure?
5. Does it set `errno`, or is that a separate rule? Do not assume every failure does.
6. Does locale, shared state, or concurrency affect the result?

## Do not confuse a fragment with a program

A fragment illustrates an expression or declaration in context. A code block with a `.c` filename and `main` is a complete program. Save it with the displayed name and use the shown compiler options. Most examples are C99; later-standard examples contain a `std:` comment. Output described as “typical” depends on the implementation or locale.
