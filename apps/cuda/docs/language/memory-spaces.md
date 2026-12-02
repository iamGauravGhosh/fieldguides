# Memory spaces and efficient access

A pointer’s type alone does not explain where its storage lives. Write the location and lifetime into your design.

| Space | Lifetime and access | Typical use |
| --- | --- | --- |
| Registers | Per thread, during execution | Scalars and small working values. |
| Local memory | Per thread; backed by device memory when needed | Spills and some automatic arrays; “local” does not mean fast. |
| Shared memory | Per block, while resident | Reuse and exchange between that block’s threads. |
| Global memory | Allocation lifetime, device-wide accessible | Inputs, outputs, and persistent state. |
| Constant memory | Device symbol lifetime, read-only in kernels | Small lookup data read uniformly by a warp. |

```cpp
// Fragment: two distinct shared-memory declarations.
__global__ void scratch_example() {
    __shared__ int fixed[128];
    extern __shared__ int dynamic[];
    fixed[threadIdx.x] = int(threadIdx.x); // requires at most 128 threads
    dynamic[threadIdx.x] = 0;             // requires enough launch shared bytes
}
```

The fragment illustrates declarations, not useful work. Dynamic shared arrays share one backing region; align manually partitioned regions correctly. A producer/consumer exchange between threads needs the appropriate barrier.

For a row-major matrix, consecutive x threads should usually access consecutive columns. Strided or scattered accesses can require more transactions. Shared-memory tiling helps only when it creates useful reuse or changes the access pattern; it adds barriers and resource pressure. Padding can reduce bank conflicts, but measure the actual layout. Start with [explicit allocations](/runtime/memory) and [matrix addition](/recipes/matrix-add).


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `__shared__` | Block-local shared storage; cross-thread accesses require correct synchronization. |
| `__constant__` | Device constant symbol; initialize from host with symbol-copy APIs. |
| `cudaMemcpyToSymbol` | Copy to a device/constant symbol; offsets and counts are in bytes. |
| `extern __shared__` | Dynamic shared region; size provided in launch configuration. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
