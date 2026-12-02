# `<stddef.h>` — Sizes & offsets

**Available since C90.** Small shared definitions for sizes, pointer differences, member offsets, and null pointers.

## Measure a member offset

```c [offset.c]
#include <stddef.h>
#include <stdio.h>

struct sample { char tag; double value; };

int main(void)
{
    printf("size=%zu value-offset=%zu\n", sizeof(struct sample),
           offsetof(struct sample, value));
    return 0;
}
```

A typical GCC target prints `size=16 value-offset=8`; other conforming layouts are possible. This is useful for understanding layout, not for defining a portable disk format.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `size_t`, `ptrdiff_t` | C90 | Unsigned object-size type and signed pointer-difference type. |
| `offsetof` | C90 | Obtain the byte offset of a non-bit-field struct member. |
| `NULL`, `wchar_t` | C90 | Null-pointer constant macro and wide-character integer type. |
| `max_align_t` | C11 | Type whose alignment is suitable for fundamental scalar alignments. |
| `nullptr_t` | C23 | The type of the nullptr predefined constant. |

### `size_t`, `ptrdiff_t` {#ref-size-t}

Unsigned object-size type and signed pointer-difference type. Use `%zu` and `%td` in C99 printf. `ptrdiff_t` subtraction requires pointers within one array (including one-past) and a representable result; it cannot safely measure arbitrary address distances.

### `offsetof` {#ref-offsetof}

Obtain the byte offset of a non-bit-field struct member. Produces a size_t integer constant expression. Do not assume member offsets from the sum of preceding sizes; alignment can insert padding. Applying it to a bit-field is undefined behavior.

### `NULL`, `wchar_t` {#ref-null}

Null-pointer constant macro and wide-character integer type. NULL is not a universal all-bits-zero byte pattern. wchar_t's representation and encoding depend on the implementation.

### `max_align_t` {#ref-max-align-t}

Type whose alignment is suitable for fundamental scalar alignments. It is not available in C99, and it does not promise support for every extended over-alignment. Use the appropriate allocation API when a type has stricter requirements.

### `nullptr_t` {#ref-nullptr-t}

The type of the nullptr predefined constant. Supports explicit null-pointer expressions without overloading the role of integer zero. It requires C23 and supporting headers.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
