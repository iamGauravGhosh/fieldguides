# Scope, lifetime & linkage

Three questions are easy to confuse: **where can I name this object**, **how long does it exist**, and **which declarations refer to the same entity**? These are scope, storage duration, and linkage.

## Storage durations

| Duration | Typical declaration | Lifetime |
| --- | --- | --- |
| Automatic | Local `int count = 0;` | Its block's execution; VLAs have special entry/declaration rules. |
| Static | File-scope object or local `static int count;` | The whole execution of the program. |
| Allocated | Storage returned by `malloc` | Until deallocation; allocation itself has no identifier scope. |
| Thread, C11 | `_Thread_local int value;` | The lifetime of the associated thread. |

Static-duration objects are zero-initialized before startup; local automatic objects without an initializer do not get a usable default value. Allocated storage from `malloc` is uninitialized. `calloc` sets all bits to zero, which is not a universal guarantee for null pointer or floating representations.

## Local static state

```c [counter.c]
#include <stdio.h>

static unsigned next_id(void)
{
    static unsigned count = 0;
    return ++count;
}

int main(void)
{
    unsigned first = next_id();
    unsigned second = next_id();
    printf("%u %u\n", first, second);
    return 0;
}
```

Output: `1 2`. `count` retains its value between calls. This does not make the function safe for concurrent calls; shared mutation needs synchronization. The separate calls avoid depending on function-argument evaluation order.

## Internal and external linkage

File-scope `static` gives a function or object internal linkage: other translation units cannot refer to it by that name. An ordinary file-scope function declaration normally has external linkage. A block local usually has no linkage.

Use `extern int application_mode;` in a header to declare a shared object and define `int application_mode = 0;` in exactly one source file. `extern` does not inherently mean “in another file”; it participates in declaration and linkage rules. A file-scope `int value;` is a tentative definition, not a harmless reusable header declaration.

## Storage-class words

C99 supports `typedef`, `extern`, `static`, `auto`, and `register` as storage-class specifiers. `auto` is normally redundant for locals in C99. C99 `register` restricts taking an address and does not promise a CPU register. C23 repurposes `auto` with type inference and adds `constexpr`; do not read those meanings back into C99.

The grammar puts typedef in this category, but it declares a type name rather than allocating an object; see [typedef](./typedef). A register-qualified C99 array also has unusual restrictions: allowing it to undergo the usual array-to-pointer conversion has undefined behavior. Avoid register in new portable code; the compiler can choose registers without it.

For a complete header/implementation example, tentative-definition pitfalls, and static inline guidance, see [headers and modules](./modules).

## Best practice

Make helpers `static`, keep mutable state near its owner, and pass context explicitly when possible. A global variable saves a parameter today but can create hidden dependencies and concurrency problems tomorrow.
