# Warps and shuffle operations

A warp is a group of 32 lanes. A shuffle moves a register value between participating lanes without a shared-memory array. This example deliberately launches one complete warp.

## Complete example

Save both <CudaDownload file="warp-sum.cu" label="warp-sum.cu" /> and <CudaDownload file="check.cuh" label="check.cuh" /> in the same directory. The helper is explained in [error handling](/learn/errors). A compatible GPU and toolkit are required; select [your target architecture](/nvcc/architectures).

```cpp [warp-sum.cu]
#include "check.cuh"
__global__ void sum_lanes(int* result) {
    int lane = threadIdx.x;
    int value = lane;
    for (int offset = 16; offset > 0; offset /= 2)
        value += __shfl_down_sync(0xffffffffu, value, offset);
    if (lane == 0) *result = value;
}
int main() {
    int* d = nullptr;
    CUDA_CHECK(cudaMalloc(&d, sizeof(int)));
    sum_lanes<<<1, 32>>>(d);
    CUDA_CHECK(cudaGetLastError());
    int result = 0;
    CUDA_CHECK(cudaMemcpy(&result, d, sizeof(int), cudaMemcpyDeviceToHost));
    CUDA_CHECK(cudaFree(d));
    if (result != 496) return EXIT_FAILURE;
    std::printf("warp sum = %d\n", result);
}
```

## Compile and run

```sh
nvcc -std=c++17 -arch=sm_75 warp-sum.cu -o warp-sum
./warp-sum
```

Expected output:

```text
warp sum = 496
```

## Why it works and what to try

All 32 lanes execute every shuffle with the same full mask. Only lane 0 holds the final total. Do not copy that full mask into a partial or divergent warp. A shuffle does not order ordinary memory accesses: use `__syncwarp(mask)` when communicating through memory. For subsets, design the membership and source lanes explicitly or use Cooperative Groups.

The program checks its calculated result before reporting success. Test edge cases before changing the launch or reusing its synchronization pattern. These terminal commands are for your own CUDA machine; this workspace runs compiled programs only in GPU-enabled CI.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `__shfl_sync` | Read a register from a named participating lane. |
| `__shfl_down_sync` | Read from a higher lane within the shuffle width; inactive source lanes give undefined values. |
| `__shfl_xor_sync` | Exchange according to a lane XOR mask among participants. |
| `__ballot_sync` | Return a bit mask of nonzero predicates from the named participants. |
| `__activemask` | Snapshot of currently active lanes; not a promise of future collective membership. |
| `__all_sync` | Test all predicates among the specified active participants. |
| `__any_sync` | Test whether any predicate among the specified active participants is true. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-c-programming-guide/index.html). See [coverage and version policy](/about) for the supported scope.
