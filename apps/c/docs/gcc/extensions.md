# GNU C extensions

GNU C provides useful tools beyond ISO C99. Keep them visible in your codebase and require GCC-compatible behavior deliberately. Use `-std=gnu99` for the examples on this page. A compiler defining `__GNUC__` may emulate GCC; it is not necessarily GNU GCC itself.

## Checked arithmetic builtins

```c [gcc-overflow.c]
/* std: gnu99 */
#include <limits.h>
#include <stdio.h>

int main(void)
{
    int result;
    if (__builtin_add_overflow(INT_MAX, 1, &result)) puts("Overflow detected");
    if (!__builtin_mul_overflow(6, 7, &result)) printf("%d\n", result);
    return 0;
}
```

Output: `Overflow detected` then `42`. `__builtin_add_overflow`, `__builtin_sub_overflow`, and `__builtin_mul_overflow` check the mathematical result against the destination type. C23 provides portable interfaces in [stdckdint](../library/stdckdint). See the [GCC builtins contract](https://gcc.gnu.org/onlinedocs/gcc/Integer-Overflow-Builtins.html).

## Type queries and statement expressions

```c [gnu-types.c]
/* std: gnu99 */
#include <stdio.h>

#define MAX_ONCE(a, b) ({ __auto_type fg_a_ = (a); \
                         __auto_type fg_b_ = (b); \
                         fg_a_ > fg_b_ ? fg_a_ : fg_b_; })

int main(void)
{
    int value = 4;
    __typeof__(value) copy = value;
    printf("%d %d\n", copy, MAX_ONCE(value + 1, 3));
    return 0;
}
```

Output: `4 5`. `({ ... })` is a statement expression and `__auto_type` is GNU type inference. They let this macro evaluate each argument once, but mixed signed types, conversions, macro name collisions, and non-GCC portability still need thought. A typed inline function is often easier to maintain. `__typeof__` is a GNU facility; C23 standardizes `typeof` with its own rules.

## Attributes and cleanup

GCC attributes can mark format-checking functions, unused values, alignment requirements, and more. A custom printf-like function can use `__attribute__((format(printf, 1, 2)))` when the format is parameter 1 and the first variadic argument is parameter 2.

The cleanup attribute can call a helper when an automatic variable leaves scope by supported exits. It is not a portable RAII system, and `longjmp` does not provide general cleanup semantics. Keep ownership explicit even when a helper reduces repetition.

## Other extensions to recognize

| Extension | Typical use | Tradeoff |
| --- | --- | --- |
| `__builtin_popcount` / `clz` / `ctz` | Bit operations | Match the integer width; older clz/ctz are undefined for zero. |
| `__int128` | Wide arithmetic on supporting targets | No standard printf conversion; target availability varies. |
| Labels as values / computed goto | Interpreter dispatch | Nonstandard control flow; use only with a measured need. |
| Nested functions | Local callback-like helpers | Address-taking can require executable-stack trampolines; prefer explicit context. |
| Packed structs | Target ABI/hardware layouts | Unaligned accesses and portability hazards; not portable serialization. |
| Inline `asm` | Target-specific instructions | Requires correct register, memory, and ordering constraints; isolate it. |

These are recognition notes, not exhaustive instructions for each extension. Use the [GCC extension manual](https://gcc.gnu.org/onlinedocs/gcc/C-Extensions.html) for implementation contracts. GNU language extensions, glibc extensions, and POSIX APIs are three different portability decisions.
