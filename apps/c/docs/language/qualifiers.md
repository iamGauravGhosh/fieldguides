# const, volatile & restrict

Qualifiers describe how a type may be accessed. They do not check buffer sizes, manage ownership, or make arbitrary concurrent code correct.

## const: limit modification through this access path

```c [const-view.c]
#include <stdio.h>

int main(void)
{
    int value = 10;
    const int *view = &value;
    value = 42;
    printf("%d\n", *view);
    return 0;
}
```

Output: `42`. The underlying object is writable; `view` is a read-only access path. Changing it through `*view` is not permitted, but changing the original object through `value` is allowed. In contrast, attempting to modify an object actually **defined with const-qualified type** has undefined behavior, even after casting away const.

| Declaration | What cannot change through this declaration |
| --- | --- |
| `const int *p` or `int const *p` | The pointed-to int. |
| `int *const p = &value` | The pointer value. |
| `const int *const p = &value` | Both the pointer and the pointed-to value through it. |
| `const char *names[3]` | Each pointed-to character through its pointer; the array's pointer elements can be reassigned. |

Use `const` on input pointers when the function will not modify those objects through that interface. It does not promise that some other alias cannot modify them. A const-qualified C99 integer object is also not automatically an [integer constant expression](./constants).

## Pointer-to-pointer conversions need extra care

A writable `int *` can convert to `const int *`. That rule does not recursively permit converting `int **` to `const int **`: it would allow a pointer to an actually const object to be smuggled into a writable pointer. Do not repair an incompatible parameter with a cast; redesign the parameter or use an intermediate pointer with a valid contract.

For a pointer typedef, const applies to the aliased type as a whole. See the [pointer alias trap](./typedef#the-pointer-alias-and-const-trap).

## volatile: observable accesses, not synchronization

Volatile accesses have special observable-access requirements under the implementation's rules. Common uses are documented device registers and restricted communication with a signal handler. What counts as an access and the hardware behavior require implementation documentation.

```c [volatile-signal.c]
#include <signal.h>
#include <stdio.h>

static volatile sig_atomic_t observed;
static void handle(int number) { (void)number; observed = 1; }

int main(void)
{
    if (signal(SIGINT, handle) == SIG_ERR) return 1;
    if (raise(SIGINT) != 0) return 1;
    if (observed) puts("Signal observed");
    return 0;
}
```

Output: `Signal observed`. The handler performs only the permitted flag assignment; normal code prints afterward. This is an ISO C example, not a POSIX API addition.

Volatile does not make `counter++` atomic, establish thread ordering, prevent data races, or necessarily flush a CPU cache. It cannot fix out-of-bounds access or a lifetime error. A `const volatile` device view can be read by the program while an external mechanism changes it; hardware access still needs a platform-specific contract.

## restrict: an aliasing promise — C99 {#restrict-an-aliasing-promise-c99}

Restricted pointer accesses impose rules when the pointed-to objects are modified during the relevant block execution. The useful question is whether conflicting accesses occur through independently based pointers, not simply whether all pointer values differ.

```c [restrict-copy.c]
#include <stddef.h>
#include <stdio.h>

static void copy_values(size_t count, int *restrict output,
                        const int *restrict input)
{
    for (size_t i = 0; i < count; ++i) output[i] = input[i];
}

int main(void)
{
    int source[] = { 10, 20, 30 }, destination[3];
    copy_values(3, destination, source);
    printf("%d %d %d\n", destination[0], destination[1], destination[2]);
    return 0;
}
```

Output: `10 20 30`. Here the accessed output elements must not overlap the input elements. Calling this helper with the same array for input and output violates its access contract. Use an overlap-supporting design, such as memmove for appropriate raw byte copies, when overlap is intended.

Two read-only inputs can alias when no conflicting modification is involved. Adding restrict does not validate this property at runtime. Read [the object model](./object-model#what-restrict-actually-promises-c99) before using it to tune an interface.

## Version notes and best practices

Const and volatile are C90; restrict is C99. C11 atomic types and operations add a separate concurrency model. C23 changes some array qualification rules, so do not extrapolate a later compiler's accepted conversion to portable C99.

Keep qualifiers where they clarify the actual contract, preserve them in public declarations, and do not cast them away just to suppress a warning. See [C99 §6.7.3](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1256.pdf) for the full qualification and restrict rules.
