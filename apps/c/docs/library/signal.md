# `<signal.h>` — Signals

**Available since C90.** Handle a limited set of asynchronous or explicitly raised events. Signal handlers have severe restrictions.

## Notify ordinary code with a flag

```c [signals.c]
#include <signal.h>
#include <stdio.h>

static volatile sig_atomic_t interrupted = 0;
static void handle_interrupt(int number)
{
    (void)number;
    interrupted = 1;
}

int main(void)
{
    if (signal(SIGINT, handle_interrupt) == SIG_ERR) return 1;
    if (raise(SIGINT) != 0) return 1;
    if (interrupted) puts("Interrupt observed outside the handler");
    return 0;
}
```

The explicit `raise` makes the demonstration reproducible. The printing happens after the handler returns. ISO C's asynchronous-handler rules allow only tightly limited object access and library calls; consult the standard and your platform before doing more than setting a flag.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `signal`, `SIG_DFL`, `SIG_IGN`, `SIG_ERR` | C90 | Install a handler or default/ignore disposition. |
| `raise`, `SIGABRT`, `SIGFPE`, `SIGILL`, `SIGINT`, `SIGSEGV`, `SIGTERM` | C90 | Send a supported signal to the executing program. |
| `sig_atomic_t` | C90 | An integer type usable for limited atomic accesses in signal handling. |

### `signal`, `SIG_DFL`, `SIG_IGN`, `SIG_ERR` {#ref-signal}

Install a handler or default/ignore disposition. signal returns the previous disposition or SIG_ERR on failure. Handler reset/blocking details are implementation-defined in ISO C. POSIX sigaction is a separate API with stronger control on Unix platforms.

### `raise`, `SIGABRT`, `SIGFPE`, `SIGILL`, `SIGINT`, `SIGSEGV`, `SIGTERM` {#ref-raise}

Send a supported signal to the executing program. raise returns zero on success and nonzero on failure. Returning from a handler for a computational fault such as SIGFPE/SIGILL/SIGSEGV is not a portable recovery strategy and can be undefined behavior.

### `sig_atomic_t` {#ref-sig-atomic-t}

An integer type usable for limited atomic accesses in signal handling. The usual C99 notification pattern is assignment to a volatile sig_atomic_t flag. This is not a thread synchronization primitive. Keep handlers minimal; do not call printf, malloc, or arbitrary library functions in an asynchronous handler.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
