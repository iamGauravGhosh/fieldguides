# `<stdatomic.h>` — Atomic operations

**Available since C11.** Coordinate access to shared values under the C11 memory model. Atomic does not imply lock-free.

::: warning Beyond C99
Select the stated C version and check your implementation. This header is not part of ISO C99.
:::

## Compare-and-exchange updates expected on failure

```c [compare-exchange.c]
/* std: c11 */
#include <stdatomic.h>
#include <stdio.h>

int main(void)
{
    atomic_int state = ATOMIC_VAR_INIT(2);
    int expected = 0;
    int changed = atomic_compare_exchange_strong(&state, &expected, 3);
    printf("changed=%d expected=%d state=%d\n", changed, expected, atomic_load(&state));
    return 0;
}
```

Output: `changed=0 expected=2 state=2`. The caller supplied the wrong expected value, so the update did not happen and `expected` was refreshed.

## Design before optimizing

Start with a mutex when multiple fields form an invariant. For a simple counter where no other data is published, relaxed fetch-add can suffice. For a publication flag, initialize data before a release store and read it only after a matching acquire load observes publication. Avoid informal “it works on x86” arguments. C99 has no standard equivalent; isolate platform APIs or move that component to C11.

## Function and symbol reference

| Name / family | Since | Purpose |
| --- | --- | --- |
| `atomic_init`, `ATOMIC_VAR_INIT`, `atomic_bool`, `atomic_char`, `atomic_schar`, `atomic_uchar`, `atomic_short`, `atomic_ushort`, `atomic_int`, `atomic_uint`, `atomic_long`, `atomic_ulong`, `atomic_llong`, `atomic_ullong`, `atomic_char16_t`, `atomic_char32_t`, `atomic_wchar_t`, `atomic_intptr_t`, `atomic_uintptr_t`, `atomic_size_t`, `atomic_ptrdiff_t`, `atomic_intmax_t`, `atomic_uintmax_t` | C11 | Initialize and name atomic object types. |
| `atomic_load`, `atomic_load_explicit`, `atomic_store`, `atomic_store_explicit` | C11 | Read or replace an atomic object's value. |
| `atomic_exchange`, `atomic_exchange_explicit` | C11 | Replace an atomic value and return the previous value. |
| `atomic_compare_exchange_strong`, `atomic_compare_exchange_strong_explicit`, `atomic_compare_exchange_weak`, `atomic_compare_exchange_weak_explicit` | C11 | Conditionally replace a value when it matches an expected value. |
| `atomic_fetch_add`, `atomic_fetch_add_explicit`, `atomic_fetch_sub`, `atomic_fetch_sub_explicit`, `atomic_fetch_or`, `atomic_fetch_or_explicit`, `atomic_fetch_xor`, `atomic_fetch_xor_explicit`, `atomic_fetch_and`, `atomic_fetch_and_explicit` | C11 | Perform an atomic update and return the old value. |
| `atomic_flag`, `atomic_flag_test_and_set`, `atomic_flag_test_and_set_explicit`, `atomic_flag_clear`, `atomic_flag_clear_explicit`, `ATOMIC_FLAG_INIT` | C11 | A guaranteed lock-free flag with test/set and clear operations. |
| `atomic_is_lock_free`, `ATOMIC_BOOL_LOCK_FREE`, `ATOMIC_CHAR_LOCK_FREE`, `ATOMIC_CHAR16_T_LOCK_FREE`, `ATOMIC_CHAR32_T_LOCK_FREE`, `ATOMIC_WCHAR_T_LOCK_FREE`, `ATOMIC_SHORT_LOCK_FREE`, `ATOMIC_INT_LOCK_FREE`, `ATOMIC_LONG_LOCK_FREE`, `ATOMIC_LLONG_LOCK_FREE`, `ATOMIC_POINTER_LOCK_FREE` | C11 | Inspect whether atomic operations are implemented lock-free. |
| `atomic_thread_fence`, `atomic_signal_fence` | C11 | Establish ordering fences for threads or a thread and its signal handlers. |
| `memory_order`, `memory_order_relaxed`, `memory_order_consume`, `memory_order_acquire`, `memory_order_release`, `memory_order_acq_rel`, `memory_order_seq_cst` | C11 | Specify ordering for atomic operations. |

### `atomic_init`, `ATOMIC_VAR_INIT`, `atomic_bool`, `atomic_char`, `atomic_schar`, `atomic_uchar`, `atomic_short`, `atomic_ushort`, `atomic_int`, `atomic_uint`, `atomic_long`, `atomic_ulong`, `atomic_llong`, `atomic_ullong`, `atomic_char16_t`, `atomic_char32_t`, `atomic_wchar_t`, `atomic_intptr_t`, `atomic_uintptr_t`, `atomic_size_t`, `atomic_ptrdiff_t`, `atomic_intmax_t`, `atomic_uintmax_t` {#ref-atomic-init}

Initialize and name atomic object types. Atomic typedef families also include least/fast-width integers. atomic_init is not itself an inter-thread synchronization operation; initialize before sharing. ATOMIC_VAR_INIT is removed in C23. Some corresponding integer typedefs are optional, so their atomic forms follow availability.

### `atomic_load`, `atomic_load_explicit`, `atomic_store`, `atomic_store_explicit` {#ref-atomic-load}

Read or replace an atomic object's value. Loads return the value; stores return nothing. Default operations are sequentially consistent. Loads cannot use release/acq_rel order; stores cannot use consume/acquire/acq_rel. An invalid ordering violates the interface contract.

### `atomic_exchange`, `atomic_exchange_explicit` {#ref-atomic-exchange}

Replace an atomic value and return the previous value. A read-modify-write operation. Choose an order that satisfies the synchronization needed for surrounding data, not merely for this value.

### `atomic_compare_exchange_strong`, `atomic_compare_exchange_strong_explicit`, `atomic_compare_exchange_weak`, `atomic_compare_exchange_weak_explicit` {#ref-atomic-compare-exchange-strong}

Conditionally replace a value when it matches an expected value. Return true on replacement. On failure, update *expected with the observed value. Weak operations may fail spuriously and are normally used in a loop. In C11/C17 the failure order must not be release/acq_rel and must not be stronger than the success order.

### `atomic_fetch_add`, `atomic_fetch_add_explicit`, `atomic_fetch_sub`, `atomic_fetch_sub_explicit`, `atomic_fetch_or`, `atomic_fetch_or_explicit`, `atomic_fetch_xor`, `atomic_fetch_xor_explicit`, `atomic_fetch_and`, `atomic_fetch_and_explicit` {#ref-atomic-fetch-add}

Perform an atomic update and return the old value. Use integer/pointer types only as each operation permits; bitwise fetch operations are for integers. Atomic pointer arithmetic follows its API's type rules. The returned value is before the modification, unlike a direct prefix increment.

### `atomic_flag`, `atomic_flag_test_and_set`, `atomic_flag_test_and_set_explicit`, `atomic_flag_clear`, `atomic_flag_clear_explicit`, `ATOMIC_FLAG_INIT` {#ref-atomic-flag}

A guaranteed lock-free flag with test/set and clear operations. Test-and-set returns the previous flag state; clear returns nothing. Initialize with ATOMIC_FLAG_INIT. A naive busy-spin lock is often less appropriate than a mutex for ordinary application code. Clear cannot use consume/acquire/acq_rel ordering.

### `atomic_is_lock_free`, `ATOMIC_BOOL_LOCK_FREE`, `ATOMIC_CHAR_LOCK_FREE`, `ATOMIC_CHAR16_T_LOCK_FREE`, `ATOMIC_CHAR32_T_LOCK_FREE`, `ATOMIC_WCHAR_T_LOCK_FREE`, `ATOMIC_SHORT_LOCK_FREE`, `ATOMIC_INT_LOCK_FREE`, `ATOMIC_LONG_LOCK_FREE`, `ATOMIC_LLONG_LOCK_FREE`, `ATOMIC_POINTER_LOCK_FREE` {#ref-atomic-is-lock-free}

Inspect whether atomic operations are implemented lock-free. Macros use 0=never, 1=sometimes, 2=always; the function checks an object/type instance. Correctness must not depend on a type being lock-free unless that is an explicit target requirement.

### `atomic_thread_fence`, `atomic_signal_fence` {#ref-atomic-thread-fence}

Establish ordering fences for threads or a thread and its signal handlers. Return nothing. Fences require an associated, correctly reasoned synchronization pattern; a fence alone does not make non-atomic racing accesses valid. signal_fence is not an inter-thread hardware synchronization substitute.

### `memory_order`, `memory_order_relaxed`, `memory_order_consume`, `memory_order_acquire`, `memory_order_release`, `memory_order_acq_rel`, `memory_order_seq_cst` {#ref-memory-order}

Specify ordering for atomic operations. Relaxed supplies atomicity without ordering other data. Acquire/release can synchronize when the required read-from relationship holds. Consume has subtle dependency rules and is generally treated conservatively by compilers; prefer acquire unless you have a proven specialized need. Sequential consistency is the safest starting point.

## Portability and best practices

Implementations may define __STDC_NO_ATOMICS__ in C11/C17. Check availability and link requirements (some GCC targets require -latomic). Signal safety is a separate issue from ordinary atomic correctness.

## Read next

[Find another symbol](./symbols) · [Read function contracts](../learn/reading-docs) · [C versions](../gcc/standards) · [Sources and coverage](../about)
