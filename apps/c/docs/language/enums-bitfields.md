# Enums & bit-fields

Enums name integer choices. Bit-fields describe integer members with a specified bit width. Neither is a portable byte-level file format.

## Enum names and values in C99

```c [enum-values.c]
#include <stdio.h>

enum status { STATUS_WAITING, STATUS_RUNNING = 10, STATUS_DONE };

static const char *status_name(enum status status)
{
    switch (status) {
    case STATUS_WAITING: return "waiting";
    case STATUS_RUNNING: return "running";
    case STATUS_DONE: return "done";
    default: return "unknown";
    }
}

int main(void)
{
    enum status current = STATUS_RUNNING;
    printf("%s done=%d\n", status_name(current), STATUS_DONE);
    return 0;
}
```

Output: `running done=11`. The first unassigned enumerator starts at zero; later ones increment the previous value. Different enumerators can intentionally share a value, but duplicate case values in one switch are not permitted.

In C99, enumeration constants have type int and their values must be representable as int. The enum type itself has an implementation-selected compatible integer type under the standard's rules. Do not assume its size or printf representation. A cast to int is suitable for a declared enumerator value; arbitrary enum objects are not a closed set validated against their declared constants.

For input parsing, explicitly recognize allowed values. Do not accept every integer merely because it can be cast to enum status. C99 also does not provide standard incomplete forward enum declarations or fixed underlying-type syntax; newer standards and compiler extensions differ.

## Enum constants can name bit masks

```c [enum-flags.c]
#include <stdio.h>

enum permission { CAN_READ = 1U << 0, CAN_WRITE = 1U << 1, CAN_EXECUTE = 1U << 2 };

int main(void)
{
    unsigned permissions = CAN_READ | CAN_WRITE;
    permissions &= ~(unsigned)CAN_WRITE;
    printf("read=%d write=%d\n", (permissions & CAN_READ) != 0,
           (permissions & CAN_WRITE) != 0);
    return 0;
}
```

Output: `read=1 write=0`. These small enumerator values fit int. For a high-bit mask that does not fit int on your target, use a suitable unsigned constant/macro rather than assuming a C99 enum can hold any unsigned value. Validate shift counts and promoted types.

## Define bit-field members deliberately

```c [bit-fields.c]
#include <stdio.h>

struct flags {
    unsigned int ready : 1;
    unsigned int mode : 3;
    signed int delta : 3;
};

int main(void)
{
    struct flags flags = { .ready = 1, .mode = 5, .delta = 2 };
    printf("ready=%u mode=%u delta=%d\n", (unsigned)flags.ready,
           (unsigned)flags.mode, (int)flags.delta);
    return 0;
}
```

Output: `ready=1 mode=5 delta=2`. Explicit conversions match the variadic format types after bit-field promotion. The small positive signed value is representable on all C99 signed representations.

| Rule | Consequence |
| --- | --- |
| C99 guarantees _Bool, signed int, and unsigned int bit-field base types; other permitted types are implementation-defined | Do not assume every compiler accepts long or typedef-based exotic bit-field types portably. |
| Plain int bit-field signedness is implementation-defined | Write signed int or unsigned int when the distinction matters. |
| Width is a nonnegative integer constant expression within the type's permitted bit capacity | Do not use a runtime width. A _Bool bit-field cannot exceed one bit. |
| Unnamed zero-width field separates allocation units under the standard's rules | `unsigned int : 0;` can affect placement but does not define a portable byte offset. A named zero-width field is invalid. |
| Allocation order, unit choices, and some alignment details are implementation-dependent | Raw struct bytes cannot define a cross-platform network packet. |
| Bit-fields have no separately addressable storage location | You cannot use & or sizeof directly on a bit-field, or apply offsetof to one. |

Keep assigned values within the field's range. Signed out-of-range conversion has implementation-defined consequences; it is not a portable wrapping counter. Adjacent fields can share storage, so separate-looking updates are not automatically independent concurrent accesses.

For protocols and external files, use explicit unsigned masks and shifts on defined-width values, then encode bytes deliberately. See [binary data](../recipes/binary-data) and [struct layout](./aggregates).

[C99 §6.7.2.1–§6.7.2.2](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1256.pdf) · [Language index](./symbols)
