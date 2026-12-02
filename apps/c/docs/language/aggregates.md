# Structs, unions & enums

A `struct` collects different fields into one value. An `enum` gives integer constants readable names. A `union` gives several members overlapping storage, so you must track which interpretation is valid.

For naming these types, read [typedef](./typedef). For the detailed enumeration and bit-field rules, read [enums and bit-fields](./enums-bitfields). [Initialization](./initialization) covers nested designators and compound-literal lifetime.

## Struct values and designated initializers

```c [structs.c]
#include <stdio.h>

struct point { double x, y; };

static struct point translate(struct point p, double dx, double dy)
{
    return (struct point){ .x = p.x + dx, .y = p.y + dy };
}

int main(void)
{
    struct point p = { .y = 4, .x = 3 };
    struct point q = translate(p, 1, 2);
    struct point *view = &q;
    printf("(%.0f, %.0f)\n", view->x, view->y);
    return 0;
}
```

Output: `(4, 6)`. `.` accesses a struct value; `->` accesses through a pointer. C99 compound literals, such as `(struct point){...}`, create unnamed objects. At block scope they live until that block ends; at file scope they have static storage duration.

Struct assignment copies members, including arrays, but does not make deep copies of pointed-to objects. Two structs holding the same allocated pointer need an explicit ownership policy.

## Tagged unions

```c [tagged-union.c]
#include <stdio.h>

enum kind { INTEGER, REAL };
struct number {
    enum kind kind;
    union { long integer; double real; } value;
};

int main(void)
{
    struct number n = { .kind = REAL, .value.real = 2.5 };
    switch (n.kind) {
    case INTEGER: printf("%ld\n", n.value.integer); break;
    case REAL: printf("%.1f\n", n.value.real); break;
    }
    return 0;
}
```

The tag tells the program which member to read. Reading a different union member reinterprets the representation under C's rules and may encounter a trap representation; it is not a portable numeric conversion. The common-initial-sequence rule has a specific, limited exception for structs in a union.

## Layout, padding, and bit-fields

Members appear in declaration order, with possible padding between and after them. `sizeof(struct T)` can exceed the sum of field sizes. Do not compare structs with `memcmp` for value equality or write their raw bytes as a portable file format. Padding and byte order can differ.

Bit-fields such as `unsigned ready : 1;` can pack flags, but allocation order and several layout details are implementation-defined. You cannot take a bit-field's address. Use explicit unsigned masks and byte encoding for portable protocols.

## Flexible array members — C99

The last member of a struct with more than one named member may be an incomplete array, for example `struct packet { size_t length; unsigned char data[]; };`. Allocate enough space for both the struct and payload, checking addition overflow. `sizeof(struct packet)` excludes the flexible payload. Assignment of the struct does not copy that payload. This is different from GCC's nonstandard zero-length array extension.


## Flexible array example: a single owned allocation

```c [flexible-array.c]
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct packet { size_t length; unsigned char data[]; };

int main(void)
{
    const unsigned char payload[] = { 10, 20, 30 };
    size_t n = sizeof payload;
    if (n > SIZE_MAX - sizeof(struct packet)) return EXIT_FAILURE;
    struct packet *packet = malloc(sizeof *packet + n);
    if (!packet) return EXIT_FAILURE;
    packet->length = n;
    memcpy(packet->data, payload, n);
    printf("length=%zu last=%u\n", packet->length,
           (unsigned)packet->data[packet->length - 1]);
    free(packet);
    return EXIT_SUCCESS;
}
```

Output: `length=3 last=30`. One allocation owns both the metadata and bytes. This example's payload is nonempty; check that condition before indexing the last byte in a general interface. Copying only sizeof(struct packet) would lose the payload.
