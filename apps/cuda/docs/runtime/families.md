# Runtime family map and specialized APIs

Use this map when the curated API explorer does not contain the operation you need. Specialized families are navigation-level coverage, not a claim that every routine is explained here. The official [runtime modules index](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/modules.html) includes deprecated families and every overload.

| Runtime family | Use and important boundary | Reference |
| --- | --- | --- |
| Device management / versioning | Select/query devices and limits; version numbers describe different components. | [Guide](/runtime/devices) |
| Error handling / error logging | Submission diagnostics and asynchronous execution errors. | [Guide](/learn/errors) |
| Execution control / C++ routines | Kernel entry, attributes, launch configuration and supported C++ wrappers. | [Launches](/language/launches) |
| Streams / events | Queue dependencies, host waits, timing. | [Streams](/runtime/streams), [events](/runtime/events) |
| Memory / unified addressing | Allocation, byte copies, pitches, pointer attributes; address equality is not ownership. | [Memory](/runtime/memory) |
| Stream-ordered allocator | Allocate/free in stream order with pool lifetime rules. | [Pools](/runtime/pools) |
| Peer device memory access | Cross-device reachability and copies. | [Multi-GPU](/runtime/multi-gpu) |
| Occupancy | Resource constraints and residency estimates. | [Guide](/runtime/occupancy) |
| Graph management | Capture, instantiate, replay, and update dependency structures. | [Graphs](/runtime/graphs) |
| Texture / surface objects | Resource descriptors, sampling, array writes. | [Guide](/runtime/textures) |
| External resource interoperability | Imported memory and semaphore handles must match external ownership/synchronization. | [NVIDIA API](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__EXTRES__INTEROP.html) |
| Graphics interoperability | Map/unmap supported OpenGL, Direct3D, EGL, or VDPAU resources; availability is platform-specific. | [NVIDIA modules](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/modules.html) |
| Driver entry points / interactions | Driver/runtime context and version mixing; do not interchange handles. | [NVIDIA API](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__DRIVER__ENTRY__POINT.html) |
| Library management | Load library images, obtain kernel handles, manage image lifetime. | [NVIDIA API](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__LIBRARY.html) |
| Profiler control | Mark collection windows; not a timer or synchronization primitive. | [NVIDIA API](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__PROFILER.html) |
| Data types / structures | Read the structure’s version, initialization, enum, and reserved-field rules. | [NVIDIA API](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/index.html) |

For virtual memory management and lower-level context/module control, consult the [Driver API](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-driver-api/index.html). For IPC, external synchronization, sparse arrays, or graphics resources, start with a small vendor-supported sample for your platform; ordinary pointer-copy examples do not establish those ownership contracts.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/index.html). See [coverage and version policy](/about) for the supported scope.
