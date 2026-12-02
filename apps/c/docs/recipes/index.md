# Practical C99 recipes

These complete programs combine language and library features. Read their assumptions, try the normal case, then change the input to exercise failures.

| Recipe | What it combines |
| --- | --- |
| [A complete multi-file project](../learn/multiple-files) | Public header, separate implementation, application entry point, compilation and linking. |
| [Parse a command-line number](./parse-number) | argv, strtol, errno, range checks, error reporting. |
| [Copy a file](./file-copy) | Binary streams, partial writes, error indicators, resource cleanup. |
| [Sort and search records](./sort-records) | Struct arrays, qsort, bsearch, comparator contracts. |
| [Grow a dynamic array](./dynamic-array) | Ownership, checked capacity growth, realloc, cleanup. |
| [Decode a binary field](./binary-data) | Unsigned arithmetic, byte order, fixed-width types. |

Compile with `gcc -std=c99 -Wall -Wextra -Wpedantic recipe.c -o recipe`. Math recipes may additionally need `-lm`. Standard version and platform assumptions are called out where relevant.
