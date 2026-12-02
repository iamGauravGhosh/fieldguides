# Runtime API reference

The runtime API manages devices, memory, work queues, and execution. It is the usual starting point with NVCC and `<cuda_runtime.h>`. Driver API names start with `cu`; runtime names usually start with `cuda`. Their handles and error types are not interchangeable.

| Need | Guide |
| --- | --- |
| Allocate, copy, initialize, release | [Memory](/runtime/memory) |
| Share an allocation address | [Managed memory](/runtime/managed-memory) |
| Enqueue and order work | [Streams](/runtime/streams) |
| Time work or connect queues | [Events](/runtime/events) |
| Repeat a dependency graph | [Graphs](/runtime/graphs) |
| Inspect/select GPUs | [Devices](/runtime/devices) |
| Reuse pooled allocation | [Stream-ordered allocation](/runtime/pools) |
| Read sampled resources | [Textures and surfaces](/runtime/textures) |
| Assess block resource limits | [Occupancy](/runtime/occupancy) |
| Work with several GPUs | [Multi-GPU](/runtime/multi-gpu) |
| Find specialized runtime families | [Complete family map](/runtime/families) |

Every API table summarizes purpose and its important contract; use the linked NVIDIA entry for every overload, return code, and version-specific restriction. Check every error return, and [separate submission from completion](/learn/errors).

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/index.html). See [coverage and version policy](/about) for the supported scope.
