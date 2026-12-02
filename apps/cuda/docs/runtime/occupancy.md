# Occupancy and launch resource limits

Occupancy measures how many warps can be resident relative to the device’s maximum. Registers, shared memory, block size, and hardware limits constrain residency. High occupancy can help hide latency, but can also accompany unnecessary work or poor memory access.

```cpp
// Fragment: kernel has already been declared.
int suggested_grid = 0, suggested_block = 0;
// CUDA_CHECK(cudaOccupancyMaxPotentialBlockSize(
//     &suggested_grid, &suggested_block, kernel, 0, 0));
```

The suggested minimum grid is about populating the device, not the number of elements in your input. You still need correct indexing and bounds. Pass the kernel’s actual dynamic shared-memory requirement when querying; specialized kernels may have fixed-width assumptions that a generic suggestion cannot preserve.

Use the resource report from `-Xptxas=-v` and Nsight Compute to investigate a specific bottleneck. Compare a few legal block sizes with the same input and validation. Do not cap registers blindly: spilling to local memory can erase any occupancy gain. Cluster/cooperative launches add their own residency constraints.


## API contracts {#api}

| Name | Use and contract |
| --- | --- |
| `cudaOccupancyMaxPotentialBlockSize` | Suggest a resource-aware block size; preserve algorithmic requirements. |
| `cudaOccupancyMaxActiveBlocksPerMultiprocessor` | Estimate resident blocks for a kernel, block width, and dynamic shared size. |
| `cudaFuncGetAttributes` | Inspect kernel attributes such as register/shared-memory usage. |

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__OCCUPANCY.html). See [coverage and version policy](/about) for the supported scope.
