# `<threads.h>` — Threads & locks

**Available since C11.** Create threads, protect invariants with mutexes, wait with condition variables, and manage thread-local state.

::: warning Beyond C99
Select the stated C version and check your implementation. This header is not part of ISO C99.
:::

## Pass context and join before it expires

```c [thread.c]
/* std: c11 */
#include <stdio.h>
#include <threads.h>

struct job { int input; int output; };

static int work(void *context)
{
    struct job *job = context;
    job->output = job->input * 2;
    return 0;
}

int main(void)
{
    struct job job = { .input = 21, .output = 0 };
    thrd_t worker;
    if (thrd_create(&worker, work, &job) != thrd_success) return 1;
    int result;
    if (thrd_join(worker, &result) != thrd_success) return 1;
    printf("result=%d output=%d\n", result, job.output);
    return result;
}
```

On supported GNU/Linux systems use `gcc -std=c11 thread.c -o thread -pthread`. Output: `result=0 output=42`. The successful join establishes visibility of the worker's completed writes; the main thread does not access `output` concurrently.

## Condition-variable pattern

A typical worker locks the mutex, loops with `while (!ready) cnd_wait(&condition, &mutex)`, then consumes the protected data and unlocks. The producer changes `ready` under the same mutex and signals. Check every operation's result in production code and establish shutdown behavior before destroying synchronization objects.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `thrd_create`, `thrd_join`, `thrd_detach`, `thrd_t`, `thrd_start_t` | C11 | Create a thread, wait for its result, or release its join obligation. |
| `thrd_current`, `thrd_equal`, `thrd_yield`, `thrd_exit`, `thrd_sleep` | C11 | Inspect a thread, compare identities, yield, terminate, or sleep. |
| `mtx_init`, `mtx_destroy`, `mtx_lock`, `mtx_trylock`, `mtx_timedlock`, `mtx_unlock`, `mtx_t`, `mtx_plain`, `mtx_recursive`, `mtx_timed` | C11 | Initialize and operate mutexes. |
| `cnd_init`, `cnd_destroy`, `cnd_wait`, `cnd_timedwait`, `cnd_signal`, `cnd_broadcast`, `cnd_t` | C11 | Wait for a shared predicate to change while coordinating through a mutex. |
| `call_once`, `once_flag`, `ONCE_FLAG_INIT` | C11 | Run initialization once across threads. |
| `tss_create`, `tss_delete`, `tss_get`, `tss_set`, `tss_t`, `tss_dtor_t`, `TSS_DTOR_ITERATIONS` | C11 | Manage thread-specific storage keys and optional destructors. |
| `thrd_success`, `thrd_nomem`, `thrd_timedout`, `thrd_busy`, `thrd_error`, `thread_local` | C11 | Thread status constants and C11 thread-local convenience spelling. |

### `thrd_create`, `thrd_join`, `thrd_detach`, `thrd_t`, `thrd_start_t` {#ref-thrd-create}

Create a thread, wait for its result, or release its join obligation. create/join/detach return status codes. A start routine has type int(void *). Keep its context alive until the thread finishes; each joinable thread must be joined or detached once. Do not access a detached thread's expired context.

### `thrd_current`, `thrd_equal`, `thrd_yield`, `thrd_exit`, `thrd_sleep` {#ref-thrd-current}

Inspect a thread, compare identities, yield, terminate, or sleep. current returns an identifier; equal returns zero/nonzero. yield has no scheduling guarantee. exit never returns. sleep uses a duration and optional remaining duration: 0 means completed, -1 interrupted, other negative values indicate failure; it does not provide a precise scheduling deadline.

### `mtx_init`, `mtx_destroy`, `mtx_lock`, `mtx_trylock`, `mtx_timedlock`, `mtx_unlock`, `mtx_t`, `mtx_plain`, `mtx_recursive`, `mtx_timed` {#ref-mtx-init}

Initialize and operate mutexes. Most operations return status codes; destroy returns nothing. trylock can return thrd_busy. timedlock uses an absolute TIME_UTC deadline and requires the timed type. A thread must own the mutex it unlocks; destroying an in-use mutex is invalid.

### `cnd_init`, `cnd_destroy`, `cnd_wait`, `cnd_timedwait`, `cnd_signal`, `cnd_broadcast`, `cnd_t` {#ref-cnd-init}

Wait for a shared predicate to change while coordinating through a mutex. Wait atomically unlocks the owned mutex and relocks it before returning. Always recheck the predicate in a while loop: wakeups can be spurious and other threads can change state. signal/broadcast are notifications, not stored events. Timed wait uses an absolute TIME_UTC deadline.

### `call_once`, `once_flag`, `ONCE_FLAG_INIT` {#ref-call-once}

Run initialization once across threads. Initialize the flag with ONCE_FLAG_INIT. call_once returns nothing and synchronizes successful completion of initialization with other calls using the same flag. Do not use an ordinary unsynchronized static flag instead.

### `tss_create`, `tss_delete`, `tss_get`, `tss_set`, `tss_t`, `tss_dtor_t`, `TSS_DTOR_ITERATIONS` {#ref-tss-create}

Manage thread-specific storage keys and optional destructors. create/set return status codes; get returns the current pointer or NULL. delete does not call destructors for existing values. The application must define ownership and ensure key lifetime covers its users.

### `thrd_success`, `thrd_nomem`, `thrd_timedout`, `thrd_busy`, `thrd_error`, `thread_local` {#ref-thrd-success}

Thread status constants and C11 thread-local convenience spelling. Check each function's documented status set. thread_local maps to _Thread_local in C11/C17; it is a keyword in C23. Thread-local pointers can still refer to shared objects requiring locks.

## Portability and best practices

C11 thread support is optional; implementations may define __STDC_NO_THREADS__. GCC plus a language flag does not supply a missing thread library. POSIX pthreads are an alternative API, not the ISO C99 standard library.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
