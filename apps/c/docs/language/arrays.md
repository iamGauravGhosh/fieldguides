# Arrays & strings

An array stores a fixed number of elements of one type contiguously. C does not store its length beside it or automatically check indices.

## Iterate over actual elements

```c [arrays.c]
#include <stddef.h>
#include <stdio.h>

static int sum(const int *values, size_t length)
{
    int total = 0;
    for (size_t i = 0; i < length; ++i) {
        total += values[i]; /* Contract: the sum fits in int. */
    }
    return total;
}

int main(void)
{
    int values[] = { 2, 4, 6 };
    size_t count = sizeof values / sizeof values[0];
    printf("%d\n", sum(values, count));
    return 0;
}
```

Output: `12`. The `sizeof` idiom works where `values` is an array. Inside `sum`, `values` is a pointer: `sizeof values` would measure a pointer, not the original array.

## Strings are arrays with a convention

`char word[] = "cat";` allocates four elements: `c`, `a`, `t`, `\0`. `strlen(word)` is 3; `sizeof word` is 4. A string function normally requires a reachable terminating zero. A byte buffer without that terminator is not a string.

`char *word = "cat";` points at a string literal. Attempting to modify a string literal is undefined behavior, even though its elements do not have `const` type in C. Prefer `const char *word = "cat";` for read-only text.

```c [string-array.c]
#include <stdio.h>
#include <string.h>

int main(void)
{
    char word[] = "cat";
    word[0] = 'b';
    printf("%s: %zu letters, %zu bytes\n", word, strlen(word), sizeof word);
    return 0;
}
```

Output: `bat: 3 letters, 4 bytes` for this basic character set. General UTF-8 strings may use several bytes per character; `strlen` counts bytes.

## Multidimensional arrays and C99 VLAs

A two-dimensional array is an array of arrays, not an `int **`. Its row width is part of the element type. C99 lets the width depend on a parameter:

```c [matrix.c]
#include <stddef.h>
#include <stdio.h>

static int diagonal_sum(size_t n, const int matrix[n][n])
{
    int sum = 0;
    for (size_t i = 0; i < n; ++i) sum += matrix[i][i];
    return sum;
}

int main(void)
{
    const int matrix[2][2] = { { 1, 2 }, { 3, 4 } };
    printf("%d\n", diagonal_sum(2, matrix));
    return 0;
}
```

Output: `5`. A variable-length array's evaluated bound must be positive. Do not use untrusted large input for automatic VLAs: failure is not reported like `malloc` failure. For large or uncertain sizes, use checked dynamic allocation. VLA support changes in later standards; see [C versions](../gcc/standards).

## Initialize only what you need

`int data[5] = {0};` initializes every element to zero. C99 designated initializers allow `int slots[8] = { [3] = 42 };`; all other elements are zero. Flexible array members serve a different purpose; see [aggregates](./aggregates).
