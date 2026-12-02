# Pointers & ownership

A pointer value can designate an object, a function, one position past an array, or no object (a null pointer). Think of it as a way to refer to something with a type and a lifetime, not just a number.

## Address and dereference

```c [pointers.c]
#include <stdio.h>

int main(void)
{
    int score = 10;
    int *p = &score;
    *p = 15;
    printf("score=%d, same object=%d\n", score, p == &score);
    return 0;
}
```

`&score` obtains its address. `*p` designates the pointed-to object. Dereference is valid only while `p` points at a live object of an appropriate type, with adequate alignment and permission to access it.

## Pointer arithmetic follows an array

If `p` points inside an array, `p + 1` points to its next element, not necessarily the next byte. You may form a pointer one past the final element, but you must not dereference it. Pointer subtraction is defined for positions in the same array (including one-past), provided the result fits `ptrdiff_t`. Do not use relational comparisons to order unrelated allocated objects.

```c [pointer-walk.c]
#include <stdio.h>

int main(void)
{
    int values[] = { 10, 20, 30 };
    int *end = values + 3;
    for (int *p = values; p != end; ++p) printf("%d\n", *p);
    return 0;
}
```

Output is `10`, `20`, `30`, one per line.

## Allocation has an owner

```c [allocate.c]
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

int main(void)
{
    size_t count = 4;
    if (count > SIZE_MAX / sizeof(int)) return EXIT_FAILURE;
    int *values = malloc(count * sizeof *values);
    if (values == NULL) return EXIT_FAILURE;
    for (size_t i = 0; i < count; ++i) values[i] = (int)i;
    printf("last=%d\n", values[count - 1]);
    free(values);
    return EXIT_SUCCESS;
}
```

The owner must eventually call `free` exactly once. Other pointers may **borrow** the allocation but must not outlive it. A successful `realloc` ends the old allocation's lifetime, so old aliases must no longer be used even if the address appears unchanged.

Use `sizeof *pointer` to keep allocation sizes aligned with the declared type. C automatically converts `void *` to an object pointer; no cast of `malloc` is needed. Include `<stdlib.h>` so its declaration is visible.

## Common mistakes

| Mistake | Better approach |
| --- | --- |
| Return the address of a local object | Return a value, use caller-provided storage, or transfer ownership of an allocation. |
| Overwrite the only pointer with `realloc` | Use a temporary; on failure the old allocation remains yours. |
| Assume setting one pointer to `NULL` fixes all aliases | State and respect the lifetime of every borrower. |
| Dereference before checking for `NULL` | Check first; after undefined behavior, a later check cannot help. |
| Add arbitrary bytes to a `void *` | ISO C requires an object type; for byte inspection use `unsigned char *`. |

Read [object model](./object-model) for aliasing and alignment, and [stdlib](../library/stdlib) for allocation contracts.
