# Atomic operations and thread scope

Use atomics when multiple threads update the same memory location. `atomicAdd(&counter, 1)` returns the old value and prevents lost updates to that counter. It does not protect nearby fields or make an entire algorithm atomic.

The complete [histogram](/recipes/histogram) initializes bins, bounds the input, performs atomic increments, and verifies all bin counts. Another use is reserving an output slot: the old count becomes a unique index, provided you also enforce output capacity.

```cpp
// Fragment inside a kernel; counter must be aligned, initialized, and device-accessible.
#include <cuda/atomic>
// cuda::atomic_ref<int, cuda::thread_scope_device> count(*counter);
// int slot = count.fetch_add(1, cuda::std::memory_order_relaxed);
```

Relaxed order is suitable for an independent count whose result is read after completion. Publishing a payload to another concurrent worker requires an actual acquire/release protocol and a scope covering both parties. Never turn a counter into an ordinary-launch grid barrier: unscheduled blocks can prevent progress.

Integer, floating-point, width, and scope variants have different capability requirements. Check your toolkit and GPU before choosing a type. Prefer per-block aggregation when contention dominates. Scoped `cuda::atomic`/`cuda::atomic_ref` make intent clearer than assuming every legacy atomic is system-wide.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `atomicAdd` | Atomically add; returns prior value. Supported types depend on architecture. |
| `atomicCAS` | Compare-and-swap; returns old value, useful for carefully designed retry loops. |
| `atomicExch` | Atomically exchange a supported scalar value. |
| `atomicMin` | Atomically minimize a supported scalar. |
| `atomicMax` | Atomically maximize a supported scalar. |
| `atomicAnd` | Atomic bitwise AND on supported integer types. |
| `atomicOr` | Atomic bitwise OR on supported integer types. |
| `atomicXor` | Atomic bitwise XOR on supported integer types. |
| `cuda::atomic` | Owning atomic object with explicit thread scope. |
| `cuda::atomic_ref` | Atomic view of a suitably aligned existing object; obey lifetime and access rules. |

## Further reading

[Official NVIDIA documentation](https://nvidia.github.io/cccl/unstable/libcudacxx/extended_api/synchronization_primitives/atomic.html). See [coverage and version policy](/about) for the supported scope.
