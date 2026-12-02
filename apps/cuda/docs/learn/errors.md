# Read CUDA errors and fail clearly

Most runtime calls return `cudaError_t`; success is `cudaSuccess`. Always check this value. Kernel launch syntax returns no error code: call `cudaGetLastError()` immediately after launch, then check the synchronization or transfer that waits for completion.

Use this helper beside all downloadable example files:

```cpp [check.cuh]
#pragma once
#include <cuda_runtime.h>
#include <cstdio>
#include <cstdlib>

inline void check_cuda(cudaError_t status, const char* call, int line) {
    if (status != cudaSuccess) {
        std::fprintf(stderr, "line %d: %s: %s\n", line, call,
                     cudaGetErrorString(status));
        std::exit(EXIT_FAILURE);
    }
}
#define CUDA_CHECK(call) check_cuda((call), #call, __LINE__)
```

<CudaDownload file="check.cuh" label="Download check.cuh" />.

`cudaPeekAtLastError` inspects the per-host-thread last error without clearing it; `cudaGetLastError` reads and clears it. Neither waits for the kernel. Illegal memory access may appear at a later API call because the kernel ran asynchronously.

The helper exits on failure so lessons stay readable. A reusable application should use RAII owners, preserve diagnostic context, and handle cleanup/recovery deliberately; throwing exceptions from destructors is a poor cleanup strategy. Device-side C++ exceptions are not a supported replacement for host error checking.

Debug with small inputs and [`compute-sanitizer`](/nvcc/debugging). An execution error may leave the context unusable: fix the root cause and restart the process instead of repeatedly clearing the last-error flag.

## Further reading

[Official NVIDIA documentation](https://docs.nvidia.com/cuda/archive/13.0.0/cuda-runtime-api/group__CUDART__ERROR.html). See [coverage and version policy](/about) for the supported scope.
