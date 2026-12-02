# The object model

This is advanced C99 material. An object is a region of storage whose contents represent a value. Correct access depends on more than having enough bytes: its lifetime, alignment, type, and representation matter.

## Inspect bytes without inventing another type

C allows an object's representation to be inspected through a character type. For raw bytes prefer `unsigned char`. The byte order below is deliberately implementation-dependent.

```c [representation.c]
#include <stddef.h>
#include <stdio.h>

int main(void)
{
    unsigned value = 0x1234U;
    const unsigned char *bytes = (const unsigned char *)&value;
    for (size_t i = 0; i < sizeof value; ++i) {
        printf("%02x%s", (unsigned)bytes[i], i + 1 == sizeof value ? "\n" : " ");
    }
    return 0;
}
```

On a common 32-bit little-endian `unsigned`, output is `34 12 00 00`. Do not depend on that layout for a file or network packet.

## Effective type and strict aliasing

An object declared as `float` cannot generally be accessed through an `int *` merely because the sizes match. Casting a pointer does not convert the stored value or suspend aliasing rules. Access through the corresponding signed/unsigned type, certain aggregate/union types, qualified compatible types, and character types has specified allowances.

Allocated storage has no declared type. Stores through non-character lvalues and copies with `memcpy` affect its effective type according to the standard's rules. Prefer allocating for a specific object type and accessing it consistently.

To copy an existing representation, use `memcpy` into adequately sized storage. This avoids aliasing violations but does not guarantee the copied bit pattern represents a valid value of an unrelated destination type. For serialization, encode values explicitly rather than reinterpreting arbitrary input bytes as structs.

## Alignment and padding

A pointer conversion may produce an incorrectly aligned pointer for the destination type. Do not cast `buffer + 1` to a wider integer pointer and dereference it. Copy bytes into a properly aligned object and decode the format. `malloc` provides alignment suitable for types with fundamental alignment; over-aligned types need additional support in later C versions.

Padding bytes are not stable semantic data. `memcmp(&a, &b, sizeof a)` is not a general struct equality test, and writing a struct's raw representation may expose indeterminate padding.

## What `restrict` actually promises — C99 {#what-restrict-actually-promises-c99}

For an execution of the relevant block, accesses to an object modified through a restricted pointer impose restrictions on other ways that object is accessed. This is a promise to the optimizer, not a runtime check and not a blanket claim that every pointer value differs.

```c [restrict.c]
#include <stddef.h>
#include <stdio.h>

static void add(size_t n, double *restrict out,
                const double *restrict left, const double *restrict right)
{
    for (size_t i = 0; i < n; ++i) out[i] = left[i] + right[i];
}

int main(void)
{
    double left[] = { 1, 2 }, right[] = { 3, 4 }, out[2];
    add(2, out, left, right);
    printf("%.0f %.0f\n", out[0], out[1]);
    return 0;
}
```

Output: `4 6`. This function's output must not overlap the input elements accessed. The two read-only inputs may alias each other when no conflicting modification occurs. Do not add `restrict` speculatively; document the exact overlap contract.

## Volatile is a separate tool

`volatile` is relevant to implementation-defined device interfaces and limited signal interactions. It does not make increments atomic, establish inter-thread ordering, or fix a data race. Use [atomics or locks](./advanced) with a supporting standard and platform.
