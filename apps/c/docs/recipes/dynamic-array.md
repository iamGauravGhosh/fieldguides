# Grow a dynamic array

Store capacity separately from length. Grow only when needed, check arithmetic before allocating, and preserve the old allocation when growth fails.

```c [dynamic-array.c]
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

struct vector { int *data; size_t length, capacity; };

static int push(struct vector *v, int value)
{
    if (v->length == v->capacity) {
        size_t maximum = SIZE_MAX / sizeof *v->data;
        size_t next;
        if (v->capacity == maximum) return 0;
        if (v->capacity == 0) next = maximum < 4 ? maximum : 4;
        else next = v->capacity > maximum / 2 ? maximum : v->capacity * 2;
        if (next == 0) return 0;
        int *grown = realloc(v->data, next * sizeof *v->data);
        if (!grown) return 0;
        v->data = grown;
        v->capacity = next;
    }
    v->data[v->length++] = value;
    return 1;
}

int main(void)
{
    struct vector values = {0};
    for (int i = 0; i < 10; ++i) {
        if (!push(&values, i * i)) { free(values.data); return EXIT_FAILURE; }
    }
    for (size_t i = 0; i < values.length; ++i) printf("%d\n", values.data[i]);
    free(values.data);
    return EXIT_SUCCESS;
}
```

Output is the squares from 0 through 81, one per line. The vector owns its allocation. Borrowed pointers into it are invalidated by successful growth. The structure must maintain `length <= capacity` and the corresponding allocation size; do not let callers mutate these fields arbitrarily in a larger library.
