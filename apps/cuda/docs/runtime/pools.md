# Stream-ordered allocation and memory pools

Repeated allocation can stall an otherwise asynchronous pipeline. `cudaMallocAsync` and `cudaFreeAsync` put allocation lifetime into stream order and may reuse a device memory pool. Query `cudaDevAttrMemoryPoolsSupported` before relying on the feature.

```cpp
// Fragment: stream already exists and supports this device allocation path.
int* values = nullptr;
CUDA_CHECK(cudaMallocAsync(&values, 4096 * sizeof(int), stream));
CUDA_CHECK(cudaMemsetAsync(values, 0, 4096 * sizeof(int), stream));
CUDA_CHECK(cudaFreeAsync(values, stream));
CUDA_CHECK(cudaStreamSynchronize(stream));
```

The pointer may be used by later work in that stream between allocation and free. Work in another stream needs dependencies that prove allocation has occurred and all uses finish before free. Do not access the allocation after the free operation’s ordering point, even if the pool keeps its physical memory.

A second use is retaining a pool across batches and tuning its release threshold to reduce reallocation. Retention is a memory/performance tradeoff: measure peak usage and coexistence with other workloads. Pool allocation does not fix a use-after-free bug. Keep the original allocation/transfer implementation as a correctness baseline.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cudaMallocAsync` | Allocate in stream order from the device pool; supported devices only. |
| `cudaFreeAsync` | Release in stream order after all dependent uses. |
| `cudaDeviceGetDefaultMemPool` | Obtain the default device pool for inspection/configuration. |
| `cudaMemPoolSetAttribute` | Set pool policy, e.g. release threshold; preserve other users’ requirements. |
| `cudaMemPoolTrimTo` | Request release of unused pool storage; not a release of live allocations. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__MEMORY__POOLS.html). See [coverage and version policy](/about) for the supported scope.
