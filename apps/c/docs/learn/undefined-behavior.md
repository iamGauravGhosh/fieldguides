# Undefined behavior & portability

When the C standard imposes no requirements on an operation, the behavior is **undefined**. A crash is only one possible outcome. A compiler may optimize under the assumption that a conforming program never reaches that operation.

## Three different kinds of uncertainty

| Category | Meaning | Example |
| --- | --- | --- |
| Undefined behavior | The standard imposes no requirements. | Signed overflow, out-of-bounds access, use after free. |
| Unspecified behavior | A permitted choice need not be documented. | Which function argument is evaluated first. |
| Implementation-defined behavior | A permitted choice must be documented by the implementation. | Plain char signedness, many integer representation properties in C99. |

Unspecified evaluation order is not automatically undefined behavior. It becomes undefined when your expression violates sequencing requirements, such as modifying the same scalar twice without the required sequencing.

## Common mistakes and repairs

| Mistake | Why | Repair |
| --- | --- | --- |
| `INT_MAX + 1` in signed int | Result is not representable. | Check before adding or use checked arithmetic. |
| `array[length]` | One past the last element is not an element. | Require index < length. |
| Read through a freed pointer | Object lifetime has ended. | Enforce borrowing/ownership lifetimes. |
| Return `&local` | The local object dies when the function returns. | Return a value or use caller storage. |
| `printf("%d", a_long)` | Variadic type does not match format. | Use `%ld` for long. |
| `isdigit(ch)` for negative plain char | Argument is outside the ctype domain. | Convert stored char to unsigned char first. |
| Overlapping `memcpy` | The copy contract forbids overlap. | Use memmove. |
| `i = i++` in C99 | Modifications are not properly sequenced. | Use a separate increment statement. |
| `1U << width_of_unsigned` | Shift count is out of range. | Validate count < promoted width. |
| Dereference an int pointer made from arbitrary bytes | Alignment/effective-type/value rules may fail. | Decode bytes explicitly or copy into a proper object. |

## “It worked once” is not a contract

Optimization levels, inputs, target architectures, and compiler versions can expose an existing mistake. Disabling optimization does not establish correctness. Do not infer portability from a single machine's output.

Sanitizers detect selected violations on executed paths. Warnings and static analysis find other classes. Use them together with clear interfaces and code review. See [object model](../language/object-model) and [GCC tooling](../gcc/tooling).
