# Synchronization and the memory model

Synchronization answers two questions: who must arrive, and which memory accesses become ordered? A fence alone is not a meeting point. A barrier in one block says nothing about other blocks.

```cpp
// Fragment: all participating block threads execute both accesses and the barrier.
__global__ void exchange(int* output) {
    __shared__ int slot[128];
    int t = threadIdx.x; // launch exactly 128 threads
    slot[t] = t;
    __syncthreads();
    output[t] = slot[(t + 1) % 128];
}
```

The result begins `1, 2, 3` and ends `0`. An out-of-range input thread may store a neutral value and still participate in the barrier; do not hide a block collective behind a condition that only some required threads take.

For block-independent phases, use two kernels in the same stream. The next kernel sees completed writes from the preceding kernel. Use events to connect different streams. Host synchronization waits for GPU completion; it is not a device function for arbitrary grid coordination.

`volatile` does not replace atomics, barriers, or acquire/release ordering. Legacy atomic arithmetic alone also does not publish unrelated data. Read [atomics and scope](/language/atomics), then [Cooperative Groups](/language/cooperative-groups) for explicit participants.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `__syncthreads` | Block barrier and memory ordering for participating block threads. |
| `__syncthreads_count` | Block collective: count nonzero predicates; all participants must call. |
| `__syncthreads_and` | Block collective: test whether all predicates are nonzero. |
| `__syncthreads_or` | Block collective: test whether any predicate is nonzero. |
| `__syncwarp` | Warp synchronization for the specified participating mask. |
| `__threadfence` | Device-scope memory fence; does not make other threads wait. |
| `__threadfence_block` | Block-scope memory fence; not a block barrier. |
| `__threadfence_system` | System-scope fence subject to supported memory/platform behavior. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
