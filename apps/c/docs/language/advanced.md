# Generics, alignment & atomics

These facilities extend the C99 foundation. This page labels the minimum version; a GCC language flag alone does not guarantee the system library implements every header.

## Generic selection — C11 {#generic-selection-c11}

`_Generic` chooses an expression based on a type without evaluating its controlling expression. It is useful for small type-directed interfaces; it is not a template system.

```c [generic.c]
/* std: c11 */
#include <stdio.h>
#define TYPE_NAME(x) _Generic((x), int: "int", double: "double", default: "other")

int main(void)
{
    printf("%s %s\n", TYPE_NAME(42), TYPE_NAME(2.5));
    return 0;
}
```

Output: `int double`. All association expressions must still be valid in context; an unchosen invalid expression can still cause a diagnostic. A useful pattern is to select a function designator and then call it. In C99, use explicitly named functions or `<tgmath.h>` for its supported numeric families.

## Alignment and compile-time checks — C11 {#alignment-and-compile-time-checks-c11}

```c [alignment.c]
/* std: c11 */
#include <stdalign.h>
#include <stddef.h>
#include <stdio.h>

_Static_assert(sizeof(int) >= 2, "int must be at least two bytes");

int main(void)
{
    alignas(max_align_t) unsigned char storage[64];
    printf("int alignment=%zu, buffer=%zu bytes\n", alignof(int), sizeof storage);
    return 0;
}
```

`_Alignas` requests alignment; it cannot weaken the natural requirement. `_Alignof` reports a type's alignment. `<stdalign.h>` supplies convenient C11 spellings. This buffer declaration provides alignment; it does not by itself make arbitrary typed access to a declared character array valid. C23 makes `alignas`, `alignof`, and `static_assert` keywords.

## Atomics and the memory model — C11 {#atomics-and-the-memory-model-c11}

An atomic operation avoids torn accesses and participates in C's concurrency rules. A data race on ordinary shared data causes undefined behavior. Protect compound invariants with a mutex; making each field atomic does not automatically make the whole invariant safe.

```c [atomic-counter.c]
/* std: c11 */
#include <stdatomic.h>
#include <stdio.h>

int main(void)
{
    atomic_int count = ATOMIC_VAR_INIT(0);
    int old = atomic_fetch_add_explicit(&count, 3, memory_order_relaxed);
    printf("before=%d after=%d\n", old, atomic_load(&count));
    return 0;
}
```

Output: `before=0 after=3`. Compile in C11 mode. Some targets need `-latomic` for certain atomic types. `ATOMIC_VAR_INIT` is available in C11/C17 but removed in C23; use ordinary initialization for new C23 code.

Default atomic operations use sequential consistency. `memory_order_relaxed` provides atomicity without publishing other data. Release/acquire can publish non-atomic data when an acquire operation observes the matching release sequence. Do not choose a weaker order only for speed; first write down and verify the synchronization argument. See [stdatomic](../library/stdatomic).

## Threads and portability

C99 has no standard thread API or inter-thread memory model. POSIX threads are a separate API often used with GCC on Unix systems. C11 `<threads.h>` can be optional; check your implementation. `_Thread_local` creates one object per thread but does not protect shared pointed-to objects. [Threads](../library/threads) includes a complete example.

## No-return functions

C11 `_Noreturn` describes a function that never returns to its caller; `exit`, `abort`, or an infinite loop can satisfy it. It does not imply “returns a null value.” C23 uses `[[noreturn]]`. Prefer returning errors in ordinary library code so the caller can decide whether to terminate.
